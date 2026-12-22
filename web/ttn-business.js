// Business interchange for locally exported ZonaFranca / TTN records.
let pendingTtnImport=[];
function mapTtnBusiness(bundle){
 if(bundle?.format!=='circa-ttn-business-v1')throw Error(t('Formato de intercambio desconocido.','Unknown interchange format.'));
 for(const key of ['legal_vehicles','investment_funds','fund_portfolio','tokens','project_links','instrument_terms'])
  if(!Array.isArray(bundle[key]))throw Error(key);
 const projects=circleProjects();
 return bundle.investment_funds.map(f=>{
  const vehicle=bundle.legal_vehicles.find(v=>v.id===f.legal_vehicle_id);
  const terms=bundle.instrument_terms.find(v=>v.fund_id===f.id);
  if(!vehicle||!terms||!f.id||!vehicle.name)throw Error(t('Falta vehículo o condiciones del fondo.','Missing vehicle or fund terms.'));
  const rows=bundle.fund_portfolio.filter(r=>r.fund_id===f.id);
  const weights=new Map();
  for(const row of rows){
   const token=bundle.tokens.find(v=>v.id===row.token_id);
   const link=bundle.project_links.find(v=>v.token_id===row.token_id);
   const p=projects.find(v=>v.id===link?.project_id);
   const w=Number(row.allocation_percentage);
   if(!token||!p||!Number.isFinite(w)||w<=0||w>100)throw Error(t('Activo sin proyecto vinculado o asignación inválida.','Asset without linked project or invalid allocation.'));
   weights.set(p.id,(weights.get(p.id)||0)+w);
  }
  const allocation=[...weights].map(([id,weight])=>({id,weight}));
  if(Math.abs(allocation.reduce((a,b)=>a+b.weight,0)-100)>.001)throw Error(t('La cartera debe sumar 100%.','Portfolio must total 100%.'));
  for(const key of ['supply','price','minimum','months','target','fee','lock'])
   if(typeof terms[key]!=='number'||!Number.isFinite(terms[key])||terms[key]<0)throw Error(key);
  if(!terms.supply||!terms.price||!terms.months||terms.currency!=='USD'||!names[vehicle.country])throw Error(t('Revisá moneda, plazo y jurisdicción. El prototipo admite USD.','Check currency, term and jurisdiction. This prototype supports USD.'));
  for(const key of ['instrument','symbol','network','distribution','rights'])if(typeof terms[key]!=='string'||!terms[key].trim())throw Error(key);
  return {id:'ttn-'+f.id,sourceFundId:f.id,sourceVehicleId:vehicle.id,name:vehicle.name,country:vehicle.country,
   manager:String(vehicle.manager||t('Por informar','Not provided')),projects:allocation,status:'Borrador',
   instrument:terms.instrument,symbol:terms.symbol,network:terms.network,supply:terms.supply,price:terms.price,
   minimum:terms.minimum,months:terms.months,target:terms.target,fee:terms.fee,lock:terms.lock,
   distribution:[terms.distribution,terms.distribution],rights:[terms.rights,terms.rights]};
 });
}
function ttnDesk(){return `<section class="detail-block"><div class="section-kicker">ZONAFRANCA / TTN</div><h2>${t('Intercambio de estructuras','Structure exchange')}</h2><p class="muted">${t('Importá una exportación de negocio para previsualizar fondos, vehículos y asignaciones. El intercambio es local y requiere vincular los tokens a proyectos del círculo.','Import a business export to preview funds, vehicles and allocations. The exchange is local and requires mapping tokens to circle projects.')}</p><label class="media-drop">${t('Seleccionar archivo JSON','Select JSON file')}<input id="ttn-import" type="file" accept=".json,application/json"></label><p class="muted"><a href="samples/ttn-business.json" download>${t('Descargar ejemplo de intercambio','Download exchange example')} ↗</a></p><p class="notice">${t('La conexión en vivo con TTN queda pendiente. La importación crea borradores locales.','Live TTN connection remains pending. Import creates local drafts.')}</p></section>`}
document.addEventListener('change',async e=>{
 if(e.target.id!=='ttn-import'||!e.target.files[0])return;
 try{
  pendingTtnImport=mapTtnBusiness(JSON.parse(await e.target.files[0].text()));
  if(!pendingTtnImport.length)throw Error(t('No hay fondos.','No funds found.'));
  modal(t('Vista previa TTN','TTN preview'),`<div class="evidence-list">${pendingTtnImport.map(f=>`<div><span class="doc-icon">⬡</span><strong>${esc(f.name)}</strong><span class="badge">${f.projects.length} ${t('proyectos','projects')}</span></div>`).join('')}</div><p class="muted">${t('Guardar reemplaza los borradores locales con el mismo identificador TTN.','Saving replaces local drafts with the same TTN identifier.')}</p><button class="primary" data-ttn-apply="true">${t('Guardar borradores','Save drafts')}</button>`);
 }catch(error){pendingTtnImport=[];modal(t('No se pudo importar','Import failed'),`<p>${esc(error.message)}</p>`)}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-ttn-apply]')||!pendingTtnImport.length)return;
 state.trusts ||= structuredClone(sampleTrusts);
 for(const f of pendingTtnImport){const i=state.trusts.findIndex(x=>x.id===f.id);if(i<0)state.trusts.push(f);else state.trusts[i]=f}
 pendingTtnImport=[];save();dialog.close();view='structures';render();window.scrollTo(0,0);
});

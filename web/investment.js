// Illustrative business records. No issuance, subscriptions or identity operations.
const sampleTrusts = [
 {id:'f-sierra',name:'Fideicomiso Sierra Productiva',country:'MX',manager:'Gestora de muestra',projects:[{id:'cobre',weight:100}],instrument:'Participación fiduciaria',symbol:'SIP',network:'Por definir con TTN',supply:240000,price:10,minimum:10000,months:36,target:12,fee:1.5,lock:12,distribution:['Trimestral','Quarterly'],rights:['Distribuciones según contrato fiduciario','Distributions under the trust agreement'],status:'Propuesta'},
 {id:'f-andes',name:'Fideicomiso Recursos Andinos',country:'MX',manager:'Administradora de muestra',projects:[{id:'litio',weight:65},{id:'oro',weight:35}],instrument:'Participación fiduciaria de cartera',symbol:'RAI',network:'Por definir con TTN',supply:275000,price:10,minimum:5000,months:60,target:15,fee:2,lock:24,distribution:['Anual, sujeta a disponibilidad','Annual, subject to availability'],rights:['Participación en la cartera del vehículo','Participation in the vehicle portfolio'],status:'Propuesta'}
];
function trusts(){return (state.trusts||sampleTrusts).filter(f=>f.projects.some(x=>circleProjects().some(p=>p.id===x.id)))}
const projectName=id=>state.projects.find(p=>p.id===id)?.name||id;
const trustById=id=>trusts().find(f=>f.id===id);
let selectedTrust=null, roleView='investor';
const roleNames=()=>({investor:t('Inversor','Investor'),owner:t('Titular u operador','Owner or operator'),trustee:t('Administrador de fideicomiso','Trust administrator'),manager:t('Gestor del círculo','Circle manager')});
function trustAllocation(f){return `<div class="trust-allocation">${f.projects.map((x,i)=>`<span style="width:${x.weight}%;background:${colors[i%colors.length]}"></span>`).join('')}</div><div class="trust-legend">${f.projects.map((x,i)=>`<div><i style="background:${colors[i%colors.length]}"></i><span>${esc(projectName(x.id))}</span><b>${x.weight}%</b></div>`).join('')}</div>`}
function trustCards(){return trusts().map(f=>`<button class="trust-card ${selectedTrust===f.id?'chosen':''}" data-trust="${esc(f.id)}"><div class="trust-card-top"><span class="trust-mark">⬡</span><span class="badge">${esc(f.status)}</span></div><div class="section-kicker">${f.projects.length===1?t('ACTIVO INDIVIDUAL','SINGLE ASSET'):t('CARTERA MULTIPROYECTO','MULTI-PROJECT PORTFOLIO')}</div><h2>${esc(f.name)}</h2><p>${esc(place(f.country))} · ${f.projects.length} ${t('proyectos','projects')}</p>${trustAllocation(f)}<div class="trust-card-end"><span>${esc(f.symbol)}</span><b>↗</b></div></button>`).join('')}
function tokenPanel(f){return `<section class="detail-block"><div class="section-kicker">TOKENOMICS / ${esc(f.symbol)}</div><h2>${t('Condiciones del instrumento','Instrument terms')}</h2><div class="token-stats"><div><small>${t('Emisión propuesta','Proposed supply')}</small><strong>${new Intl.NumberFormat().format(f.supply)}</strong></div><div><small>${t('Precio nominal','Nominal price')}</small><strong>${cash(f.price)}</strong></div><div><small>${t('Plazo','Term')}</small><strong>${f.months} ${t('meses','months')}</strong></div><div><small>${t('Retorno objetivo anual','Annual target return')}</small><strong>${f.target}%</strong></div></div>
 ${facts([['Instrumento','Instrument',f.instrument],['Red multichain','Multichain network',f.network],['Ticket mínimo','Minimum ticket',cash(f.minimum)],['Bloqueo propuesto','Proposed lockup',f.lock+' '+t('meses','months')],['Comisión anual propuesta','Proposed annual fee',f.fee+'%'],['Distribución','Distribution',f.distribution[lang==='es'?0:1]],['Derechos propuestos','Proposed rights',f.rights[lang==='es'?0:1]]])}
 <p class="notice">${t('Condiciones ficticias sujetas a documentación y revisión. El retorno es un objetivo, puede haber pérdidas y no existe garantía de liquidez.','Fictional terms subject to documentation and review. Returns are targets, losses are possible and liquidity is not guaranteed.')}</p></section>`}
function scenarioPanel(f){return `<section class="detail-block"><div class="section-kicker">${t('SIMULACIÓN','SIMULATION')}</div><h2>${t('Explorar un escenario','Explore a scenario')}</h2><label class="scenario-input">${t('Capital hipotético en USD','Hypothetical capital in USD')}<input id="scenario-capital" type="number" min="0" step="100" value="${f.minimum}" data-target="${f.target}" data-months="${f.months}"></label><div class="scenario-result" id="scenario-result"></div><p class="muted">${t('Cálculo simple antes de comisiones e impuestos, sin reinversión. No es una oferta ni una proyección garantizada.','Simple calculation before fees and taxes, without reinvestment. No offer or guaranteed projection.')}</p></section>`}
function structures(){
 const list=trusts();if(!list.some(f=>f.id===selectedTrust))selectedTrust=list[0]?.id;
 const f=trustById(selectedTrust);
 return `<div class="section-kicker">04 / ${t('ESTRUCTURAS DE INVERSIÓN','INVESTMENT STRUCTURES')}</div><h1 class="page-title">${t('Fideicomisos e instrumentos','Trusts and instruments')}</h1><p class="lead">${t('Cada instrumento representa derechos definidos sobre un vehículo. Un vehículo puede reunir varios proyectos.','Each instrument represents defined rights in a vehicle. A vehicle can hold several projects.')}</p><div class="trust-grid">${trustCards()||empty()}</div>${roleView==='trustee'?'<button class="outline" data-edit-trust="">+ Nuevo vehículo</button>':''}${f?`<div class="structure-flow"><span>◈ ${t('Proyectos','Projects')}</span><b>→</b><span>⬡ ${esc(f.name)}</span><b>→</b><span>◉ ${esc(f.symbol)}</span><b>→</b><span>◎ ${t('Inversores','Investors')}</span></div><div class="detail-layout"><div>${tokenPanel(f)}${scenarioPanel(f)}</div><aside class="decision"><div class="section-kicker">${t('VEHÍCULO JURÍDICO','LEGAL VEHICLE')}</div><h2>${esc(f.name)}</h2>${roleView==='trustee'?'<button class="outline" data-edit-trust="'+esc(f.id)+'">'+t('Editar borrador','Edit draft')+'</button>':''}${facts([['Jurisdicción','Jurisdiction',place(f.country)],['Administrador','Administrator',f.manager]])}${trustAllocation(f)}${f.projects.map(x=>`<button class="outline wide" data-project="${esc(x.id)}">${esc(projectName(x.id))} ↗</button>`).join('')}</aside></div>`:''}`;
}
function updateScenario(){const input=document.querySelector('#scenario-capital'),out=document.querySelector('#scenario-result');if(!input||!out)return;const n=Math.max(0,Number(input.value)||0),gain=n*Number(input.dataset.target)/100*Number(input.dataset.months)/12;out.innerHTML=`<div><small>${t('Resultado objetivo hipotético','Hypothetical target gain')}</small><strong>${cash(gain)}</strong></div><div><small>${t('Capital + objetivo','Capital + target')}</small><strong>${cash(n+gain)}</strong></div>`}
const workspaceCopy=()=>({
 investor:[t('Mesa del inversor','Investor desk'),t('Explorá oportunidades, compará condiciones y organizá tu cartera.','Explore opportunities, compare terms and organize your portfolio.'),[[t('Atlas del club','Club atlas'),'atlas'],[t('Mis carteras','My portfolios'),'portfolio'],[t('Instrumentos','Instruments'),'structures'],[t('Mi perfil y wallets','My profile and wallets'),'profile']]],
 owner:[t('Mesa del titular','Project owner desk'),t('Prepará la información del proyecto y seguí sus estructuras asociadas.','Prepare project information and follow associated structures.'),[[t('Mis proyectos','My projects'),'projects'],[t('Vehículos asociados','Associated vehicles'),'structures']]],
 trustee:[t('Mesa del fideicomiso','Trust administration desk'),t('Consultá vehículos, composición de activos y condiciones propuestas.','Review vehicles, asset composition and proposed terms.'),[[t('Fideicomisos','Trusts'),'structures'],[t('Proyectos subyacentes','Underlying projects'),'projects']]],
 manager:[t('Mesa del gestor','Circle manager desk'),t('Coordiná el catálogo del círculo y las estructuras de inversión.','Coordinate the circle catalog and investment structures.'),[[t('Catálogo de proyectos','Project catalog'),'projects'],[t('Estructuras del círculo','Circle structures'),'structures'],[t('Círculos y perfil','Circles and profile'),'profile']]]
});
function workspace(){
 const [title,desc,links]=workspaceCopy()[roleView];
 return `<div class="section-kicker">05 / ${t('ESPACIO DE TRABAJO','WORKSPACE')}</div><h1 class="page-title">${title}</h1><p class="lead">${desc}</p><div class="role-banner"><span>◉</span><div><small>${t('VISTA DE MUESTRA','SAMPLE VIEW')}</small><strong>${roleNames()[roleView]}</strong></div></div><div class="workspace-grid">${links.map(([label,route],i)=>`<button class="workspace-card" data-go="${route}"><span>0${i+1} / ↗</span><strong>${label}</strong></button>`).join('')}</div>${roleView==='owner'?ownerMediaDesk():''}${roleView==='trustee'?trustDesk():''}${roleView==='manager'?ttnDesk():''}<section class="detail-block"><h2>${t('Participantes del ecosistema','Ecosystem participants')}</h2>${facts([['Titular','Owner',t('Aporta información y propone oportunidades','Provides project information and proposes opportunities')],['Administrador fiduciario','Trust administrator',t('Gestiona el vehículo y sus condiciones','Manages the vehicle and its terms')],['Gestor del círculo','Circle manager',t('Coordina el catálogo y la experiencia del club','Coordinates the catalog and club experience')],['Inversor','Investor',t('Explora instrumentos y organiza su exposición','Explores instruments and organizes exposure')],['Portal ZonaFranca / TTN','ZonaFranca / TTN portal',t('Identidad y procesos KYC/KYB compartidos previstos','Shared identity and KYC/KYB processes planned')]])}<p class="notice">${t('El selector cambia la vista de demostración. La conexión con el portal y la identidad real están pendientes.','The selector changes the demonstration view. Portal and real identity integration remain pending.')}</p></section>`;
}
function selectTrust(id){selectedTrust=id;view='structures';render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-trust]');if(b)selectTrust(b.dataset.trust)});
document.addEventListener('change',e=>{if(e.target.id==='role-view'){roleView=e.target.value;view='workspace';render();window.scrollTo(0,0)}});
document.addEventListener('input',e=>{if(e.target.id==='scenario-capital')updateScenario()});
let ownerProject=null;
function ownerMediaDesk(){
 const projects=circleProjects();if(!projects.some(p=>p.id===ownerProject))ownerProject=projects[0]?.id;
 const media=localMedia[ownerProject]||[];
 return `<section class="detail-block"><div class="section-kicker">${t('PUBLICACIÓN DEL OPERADOR O TITULAR','OPERATOR OR OWNER PUBLICATION')}</div><h2>${t('Material territorial','Territorial media')}</h2><p class="muted">${t('Añadí fotografías y recorridos a la ficha que consultará el inversor. Los archivos permanecen en esta sesión.','Add photographs and tours to the investor-facing profile. Files remain in this session.')}</p>
 <label class="scenario-input">${t('Proyecto','Project')}<select id="owner-project">${projects.map(p=>`<option value="${esc(p.id)}" ${p.id===ownerProject?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
 ${ownerProject?`<label class="media-drop">＋ ${t('Seleccionar fotos o videos','Select photos or videos')}<input id="owner-upload" type="file" accept="image/*,video/*" multiple></label>
 <div class="owner-media-list">${media.map((m,i)=>`<div>${m.type.startsWith('video/')?`<video src="${m.url}" controls></video>`:`<img src="${m.url}" alt="">`}<span>${esc(m.name)}</span><button class="outline" data-remove-media="${i}">${t('Quitar','Remove')}</button></div>`).join('')||`<p class="muted">${t('Sin archivos propios añadidos.','No owner files added yet.')}</p>`}</div>
 <button class="outline" data-owner-gis="true">＋ ${t('Importar capas GIS','Import GIS layers')}</button> <button class="primary" data-project="${esc(ownerProject)}">${t('Vista previa de ficha','Preview profile')} ↗</button>`:empty()}</section>
 <section class="detail-block"><div class="section-kicker">${t('SERVICIO DEL CÍRCULO','CIRCLE SERVICE')}</div><h2>${t('Publicación y promoción','Listing and promotion')}</h2><p class="muted">${t('El titular u operador autorizado puede contratar la publicación y difusión de la oportunidad. El pago del servicio no garantiza captar capital.','The owner or authorized operator may contract listing and promotion services. Payment does not guarantee fundraising.')}</p>
 ${listingDraft()} ${facts([['Pagador propuesto','Proposed payer',t('Titular u operador contratado','Contracted owner or operator')],['Concepto','Purpose',t('Publicación, difusión y operación del círculo','Listing, promotion and circle operation')],['Tarifa','Fee',t('Por definir en contrato','To be defined by agreement')],['Comisión fiduciaria','Trust administration fee',t('Se define por separado en el vehículo','Defined separately in the vehicle')]])}</section>`;
}
function trustDesk(){return `<section class="detail-block"><div class="section-kicker">${t('GESTIÓN FIDUCIARIA','TRUST MANAGEMENT')}</div><h2>${t('Vehículos a cargo','Vehicles under management')}</h2><div class="trust-grid">${trustCards()}</div><button class="outline" data-edit-trust="">+ ${t('Nuevo vehículo','New vehicle')}</button><p class="muted">${t('Las condiciones propuestas se consultan en cada vehículo.','Proposed terms are available in each vehicle.')}</p></section>`}
document.addEventListener('change',e=>{
 if(e.target.id==='owner-project'){ownerProject=e.target.value;render()}
 if(e.target.id==='owner-upload'&&ownerProject){
  localMedia[ownerProject] ||= [];
  for(const f of e.target.files)if(f.type.startsWith('image/')||f.type.startsWith('video/'))localMedia[ownerProject].push({name:f.name,type:f.type,url:URL.createObjectURL(f)});
  render();
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-remove-media]');if(!b||!ownerProject)return;
 const removed=localMedia[ownerProject]?.splice(Number(b.dataset.removeMedia),1)[0];if(removed)URL.revokeObjectURL(removed.url);render();
});
function projectStructure(id){
 const list=trusts().filter(f=>f.projects.some(x=>x.id===id));
 return block(t('Estructuras asociadas','Associated structures'),list.length?list.map(f=>`<div class="associated-vehicle"><div class="section-kicker">⬡ ${esc(f.symbol)}</div><h2>${esc(f.name)}</h2><p class="muted">${f.projects.length===1?t('Vehículo de un proyecto','Single-project vehicle'):t('Vehículo multiproyecto','Multi-project vehicle')} · ${esc(place(f.country))}</p>${trustAllocation(f)}<button class="outline" data-trust="${esc(f.id)}">${t('Ver instrumento y condiciones','View instrument and terms')} ↗</button></div>`).join(''):`<p class="muted">${t('Sin vehículo asociado todavía.','No associated vehicle yet.')}</p>`,'VEHÍCULOS / 01');
}
const navLabels=()=>({landing:t('Inicio','Home'),atlas:t('Atlas del club','Club atlas'),projects:t('Proyectos','Projects'),portfolio:t('Mis carteras','My portfolios'),structures:t('Estructuras','Structures'),workspace:t('Mesa de trabajo','Workspace'),profile:t('Mi perfil','My profile')});
function updateNavigationLabels(){
 const labels=navLabels();document.querySelectorAll('[data-view]').forEach(b=>{b.lastChild.textContent=' '+labels[b.dataset.view]});
 document.querySelector('.role-picker span').textContent=t('Vista de muestra','Sample view');
 const select=document.querySelector('#role-view');for(const o of select.options)o.textContent=roleNames()[o.value];
}
function syncWorkspaceNav(){
 updateNavigationLabels();
 const routes=roleView==='investor'?['landing','atlas','projects','portfolio','structures','workspace','profile']:['landing','workspace','projects','structures'];
 document.querySelectorAll('[data-view]').forEach(b=>b.hidden=!routes.includes(b.dataset.view));
}
function editTrust(id){
 const f=trustById(id)||{name:'',country:'MX',manager:'',symbol:'',instrument:'Participación fiduciaria',network:'Por definir con TTN',supply:10000,price:10,minimum:5000,months:36,target:0,fee:0,lock:0,projects:[]};
 modal(t('Borrador de vehículo','Vehicle draft'),`<form id="trust-form" class="form"><input type="hidden" name="id" value="${esc(id||'')}">
 <label>${t('Nombre del fideicomiso','Trust name')}<input name="name" required value="${esc(f.name)}"></label>
 <label>${t('Administrador','Administrator')}<input name="manager" required value="${esc(f.manager)}"></label>
 <label>${t('Jurisdicción','Jurisdiction')}<select name="country">${Object.keys(names).map(c=>`<option value="${c}" ${c===f.country?'selected':''}>${place(c)}</option>`).join('')}</select></label>
 <label>${t('Símbolo del instrumento','Instrument symbol')}<input name="symbol" required value="${esc(f.symbol)}"></label>
 <label>${t('Tipo de instrumento','Instrument type')}<input name="instrument" required value="${esc(f.instrument)}"></label>
 <label>${t('Red prevista','Planned network')}<input name="network" required value="${esc(f.network)}"></label>
 <div class="form-pair">${[['supply','Emisión propuesta','Proposed supply'],['price','Precio nominal USD','Nominal price USD'],['minimum','Ticket mínimo USD','Minimum ticket USD'],['months','Plazo meses','Term months'],['target','Objetivo anual %','Annual target %'],['fee','Comisión anual %','Annual fee %'],['lock','Bloqueo meses','Lockup months']].map(([k,es,en])=>`<label>${t(es,en)}<input name="${k}" type="number" min="${['supply','price','minimum','months'].includes(k)?1:0}" step="${['supply','months','lock'].includes(k)?1:'any'}" required value="${f[k]}"></label>`).join('')}</div>
 <label>${t('Distribución','Distribution')}<input name="distribution" required value="${esc(f.distribution?.[0]||'')}"></label>
 <label>${t('Derechos propuestos','Proposed rights')}<input name="rights" required value="${esc(f.rights?.[0]||'')}"></label>
 <strong>${t('Peso por proyecto (%)','Project weight (%)')}</strong><p class="muted">${t('Asigná un peso mayor a cero a cada proyecto incluido. La suma debe ser 100%.','Assign a positive weight to each included project. Total must be 100%.')}</p>
 ${circleProjects().map(p=>`<label>${esc(p.name)}<input name="weight:${esc(p.id)}" type="number" min="0" max="100" step="1" value="${f.projects.find(x=>x.id===p.id)?.weight||0}" required></label>`).join('')}
 <p id="trust-error" role="alert"></p><button class="primary">${t('Guardar borrador','Save draft')}</button></form>`);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-edit-trust]');if(b)editTrust(b.dataset.editTrust||null)});
document.addEventListener('submit',e=>{
 if(e.target.id!=='trust-form')return;e.preventDefault();
 const d=new FormData(e.target),id=d.get('id')||crypto.randomUUID();
 const projects=circleProjects().map(p=>({id:p.id,weight:Number(d.get('weight:'+p.id))})).filter(x=>x.weight>0);
 if(projects.reduce((n,x)=>n+x.weight,0)!==100){document.querySelector('#trust-error').textContent=t('Los pesos deben sumar 100%.','Weights must total 100%.');return}
 const previous=trustById(id);
 const pair=(key)=>{const value=String(d.get(key));return previous?.[key]?.[0]===value?previous[key]:[value,value]};
 const f={id,name:d.get('name'),manager:d.get('manager'),country:d.get('country'),symbol:d.get('symbol'),instrument:d.get('instrument'),network:d.get('network'),projects,distribution:pair('distribution'),rights:pair('rights'),status:'Borrador'};
 for(const k of ['supply','price','minimum','months','target','fee','lock'])f[k]=Number(d.get(k));
 state.trusts ||= structuredClone(sampleTrusts);const index=state.trusts.findIndex(x=>x.id===id);if(index<0)state.trusts.push(f);else state.trusts[index]=f;
 save();selectedTrust=id;dialog.close();view='structures';render();window.scrollTo(0,0);
});
function listingDraft(){
 const d=state.listingDrafts?.[ownerProject]||{capacity:'owner',model:'annual',amount:''};
 return `<form id="listing-form" class="form listing-form"><label>${t('Participación del solicitante','Applicant capacity')}<select name="capacity"><option value="owner" ${d.capacity==='owner'?'selected':''}>${t('Titular de la mina','Mine owner')}</option><option value="operator" ${d.capacity==='operator'?'selected':''}>${t('Operador del proyecto','Project operator')}</option></select></label>
 <label>${t('Modalidad de tarifa propuesta','Proposed fee model')}<select name="model"><option value="annual" ${d.model==='annual'?'selected':''}>${t('Anual','Annual')}</option><option value="listing" ${d.model==='listing'?'selected':''}>${t('Por publicación','Per listing')}</option><option value="custom" ${d.model==='custom'?'selected':''}>${t('A negociar','Negotiated')}</option></select></label>
 <label>${t('Importe propuesto en USD (opcional)','Proposed amount in USD (optional)')}<input name="amount" type="number" min="0" step="0.01" value="${esc(d.amount)}"></label>
 <button class="outline">${t('Guardar propuesta local','Save local proposal')}</button></form>`;
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-owner-gis]')&&ownerProject){featuredId=ownerProject;importGeo()}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='listing-form')return;e.preventDefault();const d=new FormData(e.target);
 state.listingDrafts ||= {};state.listingDrafts[ownerProject]={capacity:d.get('capacity'),model:d.get('model'),amount:d.get('amount')};save();render();
});

const territorialReferences={
 cobre:{file:'bingham-nasa.jpg',name:'Bingham Canyon · EE. UU.',source:'https://commons.wikimedia.org/wiki/File:Bingham_Canyon_mine_2007_-_NASA_Image.jpg'},
 litio:{file:'atacama-nasa.jpg',name:'Salar de Atacama · Chile',source:'https://commons.wikimedia.org/wiki/File:Salar_de_Atacama_Lithium_salt_ponds_2018.jpg'},
 oro:{file:'cerro-verde-nasa.jpg',name:'Cerro Verde · Perú',source:'https://commons.wikimedia.org/wiki/File:Cerro_Verde_mine_Peru.jpg'}
};

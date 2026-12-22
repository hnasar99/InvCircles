const seed = {
 circles:[{id:'mining',name:'Mining Investment Circle',launch:'MX',vertical:'mining'}],
 projects:[
  {id:'cobre',name:'Sierra del Cobre',mineral:'Cobre',en:'Copper',countries:['MX'],stage:'Operación',stageEn:'Operating',amount:2400000,jurisdictions:['MX'],vehicleCountry:'MX',art:0},
  {id:'litio',name:'Cuenca del Litio',mineral:'Litio',en:'Lithium',countries:['MX','AR'],stage:'Desarrollo',stageEn:'Development',amount:1800000,jurisdictions:['MX'],vehicleCountry:'US',art:1},
  {id:'oro',name:'Altiplano Norte',mineral:'Oro',en:'Gold',countries:['PE'],stage:'Exploración',stageEn:'Exploration',amount:950000,jurisdictions:['PE'],vehicleCountry:'PE',art:2}
 ],
 portfolio:[{id:'cobre',weight:45},{id:'litio',weight:30},{id:'oro',weight:25}],
 mode:'basket', member:'Pendiente', positions:[]
};
let state;
try { state=JSON.parse(localStorage.getItem('circa-demo-v1')) || structuredClone(seed); }
catch { state=structuredClone(seed); }
let lang='es', view='landing', country='all', query='';
const currentCircle=()=>state.circles.find(c=>c.id===state.activeCircle)||state.circles[0];
const circleProjects=()=>state.projects.filter(p=>(p.circleId||'mining')===currentCircle().id);
function switchCircle(id){
 if(!state.circles.some(c=>c.id===id)||id===currentCircle().id)return;
 state.circleData ||= {};
 state.circleData[currentCircle().id]={portfolio:state.portfolio,positions:state.positions,mode:state.mode};
 const next=state.circleData[id]||{portfolio:[],positions:[],mode:'basket'};
 Object.assign(state,next);state.activeCircle=id;country='all';query='';save();
}
const names={MX:['México','Mexico'],AR:['Argentina','Argentina'],PE:['Perú','Peru'],CL:['Chile','Chile'],CO:['Colombia','Colombia'],US:['Estados Unidos','United States']};
const t=(es,en)=>lang==='es'?es:en;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>localStorage.setItem('circa-demo-v1',JSON.stringify(state));
const cash=n=>new Intl.NumberFormat(lang==='es'?'es-MX':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const place=c=>names[c]?.[lang==='es'?0:1]||c;
const stage=p=>lang==='es'?p.stage:p.stageEn;
const mineral=p=>lang==='es'?p.mineral:p.en;
const countries=p=>p.countries.map(place).join(' · ');
const colors=['#42d9ce','#9579ff','#f2b36b','#68aaff','#f479ad'];
const content=document.querySelector('#content');
const dialog=document.querySelector('#dialog');
const dc=document.querySelector('#dialog-content');
function art(i=0){return '<img src="assets/strata-'+(i%3)+'.svg" alt="">'}
function card(p){return `<article class="card"><div class="card-art">${territorialReferences[p.id]?'<img src="assets/'+territorialReferences[p.id].file+'" alt=""><span class="reference-tag">NASA · '+t('Referencia','Reference')+'</span>':art(p.art)}<span class="tag">${esc(mineral(p))}</span></div><div class="card-body"><div class="country">⌖ ${esc(countries(p))}</div><h3>${esc(p.name)}</h3><div class="card-foot"><span class="badge">${esc(stage(p))}</span><button class="text-btn" data-project="${esc(p.id)}">${t('Ver ficha','View project')} →</button></div></div></article>`}
function metrics(){return `<div class="metrics"><div class="metric"><div class="stat-label">${t('PROYECTOS EN ATLAS','ATLAS PROJECTS')}</div><strong>${String(circleProjects().length).padStart(2,'0')}</strong></div><div class="metric"><div class="stat-label">${t('PAÍSES DE PROYECTOS','PROJECT COUNTRIES')}</div><strong>${new Set(circleProjects().flatMap(p=>p.countries)).size.toString().padStart(2,'0')}</strong></div><div class="metric"><div class="stat-label">${t('CARTERAS DE MUESTRA','SAMPLE PORTFOLIOS')}</div><strong>${String(state.portfolio.length?1:0).padStart(2,'0')}</strong></div></div>`}
function portfolioPanel(){return `<div class="panel portfolio-row"><div class="donut" style="background:conic-gradient(${gradient()})"></div><div style="flex:1"><div class="section-kicker">${t('CARTERA DE MUESTRA','SAMPLE PORTFOLIO')}</div><h2>${t('Diversificada por proyecto','Diversified by project')}</h2><div class="legend">${state.portfolio.map((e,i)=>`<span><i style="background:${colors[i%4]}"></i>${esc(state.projects.find(p=>p.id===e.id)?.name||'')} · ${e.weight}%</span>`).join('')}</div></div><button class="outline" data-go="portfolio" aria-label="Ver cartera">↗</button></div>`}
function gradient(){if(!state.portfolio.length)return '#d9dacf 0% 100%';let n=0;return state.portfolio.map((e,i)=>{let start=n;n+=e.weight;return `${colors[i%4]} ${start}% ${n}%`}).join(',')}
let featuredId='cobre';
function atlas(){
 const list=circleProjects(),featured=list.find(p=>p.id===featuredId)||list[0];
 return `<div class="console-heading"><div><div class="section-kicker">◈ ${t('CENTRO DE EXPLORACIÓN','EXPLORATION CENTER')}</div><h1>${esc(currentCircle().name)}</h1><p>${t('Proyectos, territorio y exposición en un mismo espacio.','Projects, territory and exposure in one workspace.')}</p></div><span class="demo-indicator"><i></i>${t('Entorno de muestra','Sample environment')}</span></div>
 <div class="explore-grid"><section class="terrain-panel"><div class="terrain-top"><div><div class="section-kicker">${t('VISOR TERRITORIAL','TERRAIN VIEWER')} / 3D</div><strong>${esc(featured?.name||t('Terreno de muestra','Sample terrain'))}</strong></div><span class="terrain-badge">◈ ${geoFor(featured?.id)?.sample===false?t('IMPORTADO','IMPORTED'):'DEMO'}</span></div>
 <canvas id="terrain-canvas" data-project="${esc(featured?.id||'')}" tabindex="0" aria-label="${t('Terreno interactivo. Arrastrá para rotar o usá las flechas.','Interactive terrain. Drag to rotate or use arrow keys.')}"></canvas>
 <div class="layer-bar">${layerKinds.map(kind=>`<button class="${terrainState.visible[kind]?'on':''}" data-layer="${kind}"><i style="background:${layerColors[kind]}"></i>${esc(layerName(kind))}</button>`).join('')}</div>
 <div class="terrain-controls"><span class="drag-hint">↔ ${t('Arrastrá para rotar','Drag to rotate')}</span><div><button data-terrain="relief" class="${terrainState.layer==='relief'?'active':''}">${t('Relieve','Relief')}</button><button data-terrain="geology" class="${terrainState.layer==='geology'?'active':''}">${t('Geología','Geology')}</button><button data-terrain="elevation" class="${terrainState.layer==='elevation'?'active':''}">${t('Altitud','Elevation')}</button></div><div class="zoom-controls"><button data-zoom="out" aria-label="Zoom -">−</button><button data-zoom="in" aria-label="Zoom +">+</button><button data-zoom="reset" aria-label="Restablecer vista">⌖</button></div></div>
 </section>
 <aside class="project-rail"><div class="rail-heading"><div class="section-kicker">${t('PROYECTOS','PROJECTS')}</div><span>${String(list.length).padStart(2,'0')}</span></div>
 <div class="rail-list">${list.map((p,i)=>`<button class="rail-item ${p.id===featured?.id?'active':''}" data-feature="${esc(p.id)}"><span class="rail-index">0${i+1}</span><span><b>${esc(p.name)}</b><small>${esc(mineral(p))} · ${esc(countries(p))}</small></span><i>›</i></button>`).join('')||`<p class="muted">${t('Sin proyectos todavía.','No projects yet.')}</p>`}</div>
 ${featured?`<div class="rail-summary"><div class="section-kicker">${t('PROYECTO SELECCIONADO','SELECTED PROJECT')}</div><div class="rail-amount">${cash(featured.amount)}</div><small>${t('Capital solicitado · muestra','Capital sought · sample')}</small><span class="badge">${esc(stage(featured))}</span></div>`:''}
 
 <button class="outline wide" data-action="compare" ${list.length<2?'disabled':''}>⇄ ${t('Comparar proyectos','Compare projects')}</button>
 ${featured?`<button class="primary wide" data-project="${esc(featured.id)}">${t('Abrir ficha completa','Open full profile')} →</button>`:''}
 </aside></div>
 ${metrics()}<div class="section-head"><div><div class="section-kicker">01 / ${t('OPORTUNIDADES','OPPORTUNITIES')}</div><h2>${t('Selección del atlas','Atlas selection')}</h2></div><button class="outline" data-go="projects">${t('Ver todos','View all')} →</button></div><div class="cards">${list.slice(0,3).map(card).join('')}</div>${portfolioPanel()}`
}

function projects(){return `<div class="section-kicker">ATLAS / 01</div><h1 class="page-title">${currentCircle().vertical==='mining'?t('Proyectos mineros','Mining projects'):t('Proyectos','Projects')}</h1><p class="muted">${t('Filtrá por territorio y consultá la ficha de cada oportunidad.','Filter by territory and open each opportunity’s profile.')}</p><div class="filters"><input id="search" placeholder="${t('Buscar proyecto o mineral','Search project or mineral')}" value="${esc(query)}"><select id="country"><option value="all">${t('Todos los países','All countries')}</option>${Object.keys(names).map(c=>`<option value="${c}" ${country===c?'selected':''}>${place(c)}</option>`).join('')}</select>${roleView==='manager'?'<button class="primary" data-action="new-project">+ '+t('Nuevo proyecto','New project')+'</button>':''}</div><div class="cards" id="results">${filtered().map(card).join('')||empty()}</div>`}
function empty(){return `<div class="empty">${t('No hay proyectos para este filtro.','No projects match this filter.')}</div>`}
function filtered(){return circleProjects().filter(p=>(country==='all'||p.countries.includes(country))&&[p.name,p.mineral,p.en].join(' ').toLowerCase().includes(query.toLowerCase()))}
function exposureBreakdown(){
 const regions=new Map(),stages=new Map();
 for(const e of state.portfolio){
  const p=state.projects.find(x=>x.id===e.id);if(!p)continue;
  for(const c of p.countries)regions.set(place(c),(regions.get(place(c))||0)+e.weight/p.countries.length);
  stages.set(stage(p),(stages.get(stage(p))||0)+e.weight);
 }
 const chart=(title,map)=>`<section class="exposure-card"><div class="section-kicker">${t('ANÁLISIS DE EXPOSICIÓN','EXPOSURE ANALYSIS')}</div><h2>${title}</h2>${[...map].sort((a,b)=>b[1]-a[1]).map(([name,weight],i)=>`<div class="exposure-row"><div><span>${esc(name)}</span><b>${weight.toFixed(weight%1?1:0)}%</b></div><div class="exposure-track"><i style="width:${weight}%;background:${colors[i%colors.length]}"></i></div></div>`).join('')||`<p class="muted">—</p>`}</section>`;
 return `<div class="exposure-grid">${chart(t('Por territorio','By territory'),regions)}${chart(t('Por etapa','By stage'),stages)}</div><p class="muted chart-note">${t('Distribución ilustrativa. Los proyectos multipaís se reparten en partes iguales entre sus países.','Illustrative distribution. Cross-border projects are split equally across countries.')}</p>`;
}
function portfolio(){return `<div class="section-kicker">02 / ${t('CARTERAS','PORTFOLIOS')}</div><h1 class="page-title">${t('Mesa de cartera','Portfolio desk')}</h1><p class="lead">${t('Construí una propuesta y examiná su exposición antes de tomar una decisión.','Build a proposal and examine its exposure before making a decision.')}</p>
 <div class="portfolio-workspace"><section class="portfolio-composition"><div class="section-kicker">${t('COMPOSICIÓN PROPUESTA','PROPOSED ALLOCATION')}</div><div class="portfolio-visual"><div class="donut" style="background:conic-gradient(${gradient()})"></div><div><h2>${t('Distribución por proyecto','Project allocation')}</h2><p class="muted">${state.portfolio.length} ${t('proyectos incluidos','included projects')}</p></div></div>
 <div class="exposure-chart" aria-label="Distribución por proyecto">${state.portfolio.map((e,i)=>`<span style="width:${e.weight}%;background:${colors[i%colors.length]}"></span>`).join('')}</div>
 <div class="allocation-table">${state.portfolio.map((e,i)=>{let p=state.projects.find(x=>x.id===e.id);return p?`<div><i style="background:${colors[i%4]}"></i><button class="text-btn" data-project="${esc(p.id)}">${esc(p.name)}</button><span>${esc(mineral(p))}</span><strong>${e.weight}%</strong></div>`:''}).join('')}</div><button class="outline" data-action="edit-portfolio">✎ ${t('Ajustar composición','Adjust allocation')}</button></section>
 <section class="portfolio-model"><div class="section-kicker">${t('ESTRUCTURA','STRUCTURE')}</div><h2>${t('Forma de participación','Participation form')}</h2>
 <button class="model-choice ${state.mode==='basket'?'active':''}" data-mode="basket"><strong>${t('Canasta de tokens','Token basket')}</strong><span>${t('Exposición directa a instrumentos de cada proyecto. Cada posición conserva sus condiciones.','Direct exposure to each project instrument. Each position retains its own terms.')}</span></button>
 <button class="model-choice ${state.mode==='vehicle'?'active':''}" data-mode="vehicle"><strong>${t('Vehículo de cartera','Portfolio vehicle')}</strong><span>${t('Participación en un vehículo que mantiene los activos. Requiere definir gestor, comisiones y reglas de distribución.','Participation in a vehicle holding assets. Requires a manager, fees and distribution rules.')}</span></button>
 <p class="muted">${t('Propuesta de muestra. La estructura está pendiente de definición.','Sample proposal. Structure remains to be defined.')}</p></section></div>
 ${exposureBreakdown()}<div class="panel"><div class="section-kicker">${t('INTERESES','INTERESTS')}</div><h2>${t('Proyectos individuales','Individual projects')}</h2>${state.positions.length?state.positions.map(id=>`<p><button class="text-btn" data-project="${esc(id)}">◈ ${esc(state.projects.find(p=>p.id===id)?.name||id)} →</button> <span class="badge">${t('Interés guardado','Interest saved')}</span></p>`).join(''):`<p class="muted">${t('Todavía no guardaste intereses individuales.','No individual interests saved yet.')}</p>`}<button class="outline" data-go="projects">${t('Explorar proyectos','Explore projects')} →</button></div>`}
function profile(){return `<div class="section-kicker">03 / ${t('MEMBRESÍA','MEMBERSHIP')}</div><h1 class="page-title">${t('Mi perfil','My profile')}</h1><div class="panel"><h2>${t('Perfil de inversor','Investor profile')}</h2><p class="muted">${t('Verificación KYC / KYB','KYC / KYB verification')} · <span class="badge">${t('Pendiente','Pending')}</span></p><p class="muted">${t('La verificación se integrará con TTN. Este prototipo no solicita documentos.','Verification will be integrated with TTN. This prototype does not collect documents.')}</p><button class="outline" data-action="wallet">${t('Mis wallets de muestra','Sample wallets')}</button></div><div class="panel"><h2>${t('Círculos','Circles')}</h2>${state.circles.map(c=>`<p>◈ ${esc(c.name)} · ${esc(place(c.launch))} <button class="text-btn" data-circle="${esc(c.id)}">${c.id===currentCircle().id?t('Actual','Current'):t('Abrir','Open')}</button></p>`).join('')}${roleView==='manager'?'<button class="outline" data-action="new-circle">+ '+t('Crear círculo','Create circle')+'</button>':''}</div>`}
function render(){content.innerHTML=({landing,atlas,projects,portfolio,profile,detail,structures,workspace}[view])();document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===view));document.documentElement.lang=lang;if(view==='atlas')mountTerrain();if(view==='structures')updateScenario();syncWorkspaceNav();}
function modal(title,body){dc.innerHTML=`<div class="dialog-head"><h2>${esc(title)}</h2><button data-action="dismiss" aria-label="Cerrar">×</button></div>${body}`;if(!dialog.open)dialog.showModal()}
let selectedProject=null, detailTab='overview', mediaIndex=0;
const localMedia={};
function projectDetail(id){selectedProject=id;detailTab='overview';mediaIndex=0;view='detail';render();window.scrollTo(0,0)}
function profileFor(p){return projectProfiles[p.id]||{
 region:countries(p),coordinates:t('Sin coordenadas','No coordinates'),operator:t('Por informar','Not provided'),
 summary:[t('Ficha en preparación.','Profile in preparation.'),t('Ficha en preparación.','Profile in preparation.')],
 deposit:[t('Por informar','Not provided'),t('Por informar','Not provided')],area:'—',evidence:t('Sin documentos','No documents'),
 geology:[],operations:[],legal:[],economics:[['Capital requerido','Capital sought',cash(p.amount)]],terms:[],risks:[]}}
function facts(rows){return rows.length?`<dl class="fact-list">${rows.map(r=>`<div><dt>${esc(t(r[0],r[1]))}</dt><dd>${esc(r[2])}</dd></div>`).join('')}</dl>`:`<p class="muted">${t('Información pendiente de presentar.','Information pending.')}</p>`}
function block(title,body,kicker=''){return `<section class="detail-block">${kicker?`<div class="section-kicker">${kicker}</div>`:''}<h2>${title}</h2>${body}</section>`}
function mediaView(p){
 const media=localMedia[p.id]||[];
 if(mediaIndex>0&&media[mediaIndex-1]){let m=media[mediaIndex-1];return m.type.startsWith('video/')?`<video controls src="${m.url}"></video>`:`<img src="${m.url}" alt="${esc(m.name)}">`}
 const ref=territorialReferences[p.id];
 if(ref&&mediaIndex===0)return `<img src="assets/${ref.file}" alt="${esc(ref.name)}"><span class="media-note">${esc(ref.name)} · NASA · ${t('Referencia externa, no corresponde al proyecto','External reference, not the project')} · <a href="${ref.source}" target="_blank" rel="noreferrer">${t('Fuente','Source')} ↗</a></span>`;
 return `<img src="assets/terrain.svg" alt="${t('Ilustración topográfica de muestra','Sample topographic illustration')}"><span class="media-note">${t('Ilustración · sin registro aéreo real','Illustration · no actual aerial footage')}</span>`;
}
function mediaGallery(p){return `<div class="media-stage">${mediaView(p)}</div><div class="media-strip"><button class="${mediaIndex===0?'active':''}" data-media="0"><span class="thumb-art"></span>${territorialReferences[p.id]?t('Referencia territorial','Territorial reference'):t('Vista territorial','Terrain view')}</button>${(localMedia[p.id]||[]).map((m,i)=>`<button class="${mediaIndex===i+1?'active':''}" data-media="${i+1}"><span class="thumb-icon">${m.type.startsWith('video/')?'▶':'▧'}</span>${esc(m.name)}</button>`).join('')}</div>`}
function mapView(p,pr){return `<div class="map-sheet"><img src="assets/strata-1.svg" alt=""><div class="map-pin">●</div><div class="map-info"><strong>${esc(pr.region)}</strong><small>${esc(pr.coordinates)}</small></div></div><p class="muted">${t('Mapa esquemático de muestra. Países del proyecto','Illustrative map. Project countries')} · ${esc(countries(p))}</p>`}
function detail(){
 const p=state.projects.find(x=>x.id===selectedProject);if(!p)return atlas();
 const pr=profileFor(p);
 const tabs=[['overview',t('Vista general','Overview')],['geology',t('Geología','Geology')],['operations',t('Operación','Operations')],['economics',t('Economía','Economics')],['structure',t('Fideicomiso y token','Trust and token')],['evidence',t('Evidencia','Evidence')]];
 let body='';
 if(detailTab==='overview')body=block(t('Tesis del proyecto','Project thesis'),`<p class="lead">${esc(pr.summary[lang==='es'?0:1])}</p><div class="detail-facts"><div><small>${t('Operador','Operator')}</small><strong>${esc(pr.operator)}</strong></div><div><small>${t('Yacimiento','Deposit')}</small><strong>${esc(pr.deposit[lang==='es'?0:1])}</strong></div><div><small>${t('Superficie','Area')}</small><strong>${esc(pr.area)}</strong></div></div>`)+block(t('Territorio','Territory'),mapView(p,pr),'02')+block(t('Riesgos a considerar','Risks to consider'),`<ul class="risk-list">${pr.risks.map(r=>`<li>${esc(r)}</li>`).join('')||'<li>—</li>'}</ul>`,'03');
 if(detailTab==='geology')body=block(t('Conocimiento geológico','Geological knowledge'),facts(pr.geology)+`<p class="muted">${t('Los recursos y las reservas requieren sus propias categorías, fecha, norma y fuente. Los resultados exploratorios no equivalen a reservas.','Resources and reserves have distinct categories, dates, standards and sources. Exploration results are not reserves.')}</p>`,'01')+block(t('Informe de referencia','Reference report'),`<p>${esc(pr.evidence)}</p>`);
 if(detailTab==='operations')body=block(t('Capacidad operativa','Operating capacity'),facts(pr.operations),'01')+block(t('Situación jurídica y ambiental','Legal and environmental status'),facts(pr.legal),'02');
 if(detailTab==='economics'){
 const e=projectEconomics[p.id];
 const scenarios=e?.scenarios?.length?`<div class="scenario-table"><table><thead><tr><th>${t('Escenario','Scenario')}</th><th>${t('Precio','Price')}</th><th>${t('Retorno objetivo','Target return')}</th></tr></thead><tbody>${e.scenarios.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<p class="muted">${t('Sin escenarios declarados.','No scenarios declared.')}</p>`;
 body=block(t('Economía del proyecto','Project economics'),facts(pr.economics)+ (e?facts([['Producción histórica','Historical production',e.production],['Inversión histórica','Historical investment',e.investment],['Flujo de fondos','Cash flow',e.cashflow]]):''),'01')+
 block(t('Condiciones de la oportunidad','Opportunity terms'),facts(pr.terms)+ (e?facts([['Instrumento propuesto','Proposed instrument',e.instrument]]):''),'02')+
 block(t('Escenarios y riesgos','Scenarios and risks'),scenarios+`<p class="muted">${t('Supuestos ficticios para explorar la sensibilidad. No representan rendimientos garantizados.','Fictional assumptions for sensitivity exploration. Returns are not guaranteed.')}</p><ul class="risk-list">${pr.risks.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`,'03');
 }
 if(detailTab==='structure')body=projectStructure(p.id);
 if(detailTab==='evidence')body=block(t('Carpeta de evidencia','Evidence room'),`<p class="muted">${t('Inventario documental de muestra. Los originales y su revisión quedan pendientes.','Sample document inventory. Originals and review remain pending.')}</p><div class="evidence-list">${[pr.evidence,t('Derechos y permisos','Rights and permits'),t('Modelo financiero','Financial model'),t('Contrato comercial','Commercial agreement'),t('Estructura del instrumento','Instrument structure')].map((x,i)=>`<div><span class="doc-icon">▤</span><strong>${esc(x)}</strong><span class="badge">${i===0?t('Declarado','Declared'):t('Pendiente','Pending')}</span></div>`).join('')}</div>`);
 return `<div class="detail-top"><button class="text-btn" data-go="projects">← ${t('Todos los proyectos','All projects')}</button><span class="badge">${t('Ficha de muestra','Sample profile')}</span></div>
 <div class="detail-heading"><div class="section-kicker">${esc(mineral(p))} / ${esc(stage(p))}</div><h1 class="page-title">${esc(p.name)}</h1><p class="muted">⌖ ${esc(countries(p))} · ${esc(pr.operator)}</p></div>
 <div class="detail-layout"><div class="detail-main">${mediaGallery(p)}<div class="detail-tabs">${tabs.map(([id,label])=>`<button class="${detailTab===id?'active':''}" data-tab="${id}">${label}</button>`).join('')}</div><div id="detail-body">${body}</div></div>
 <aside class="decision"><div class="section-kicker">${t('OPORTUNIDAD','OPPORTUNITY')}</div><h2>${t('Ficha de inversión','Investment brief')}</h2><div class="decision-amount">${cash(p.amount)}</div><small class="muted">${t('Capital solicitado · muestra','Capital sought · sample')}</small>${facts(pr.terms.slice(0,4))}<p class="muted">${t('Vehículo','Vehicle')} · ${esc(p.vehicleCountry?place(p.vehicleCountry):t('Por definir','To be defined'))}</p><button class="primary wide" data-interest="${esc(p.id)}">${state.positions.includes(p.id)?t('Interés guardado ✓','Interest saved ✓'):t('Guardar interés','Save interest')} →</button><button class="outline wide" data-propose="${esc(p.id)}">${t('Añadir a propuesta de cartera','Add to portfolio proposal')} +</button><small class="muted">${t('Guardar interés no compromete capital.','Saving interest does not commit capital.')}</small></aside></div>`;
}

function layerName(k){
 return ({concession:t('Concesiones','Concessions'),road:t('Caminos','Roads'),infrastructure:t('Infraestructura','Infrastructure'),geology:t('Geología','Geology'),evidence:t('Evidencia','Evidence')})[k]||k;
}
function importGeo(){
 const p=circleProjects().find(p=>p.id===featuredId)||circleProjects()[0];if(!p)return;
 modal(t('Importar capas GIS','Import GIS layers'),`<p class="muted">${esc(p.name)} · ${t('Los archivos se procesan en este navegador.','Files are processed in this browser.')}</p>
 <form id="geo-form" class="form"><label>${t('Grilla de elevación JSON','Elevation grid JSON')}<input type="file" name="grid" accept=".json,application/json"></label>
 <label>${t('Capas GeoJSON','GeoJSON layers')}<input type="file" name="features" accept=".json,.geojson,application/geo+json,application/json"></label>
 <p class="muted">${t('EPSG:4326, elevación en metros. GeoJSON admite puntos, líneas y polígonos con properties.kind: concession, road, infrastructure, geology o evidence.','EPSG:4326, elevation in meters. GeoJSON supports points, lines and polygons with properties.kind: concession, road, infrastructure, geology or evidence.')}</p>
 <p class="muted">${t('Un archivo importado reemplaza esa capa de muestra para este proyecto.','An imported file replaces that sample layer for this project.')}</p><div class="sample-links"><a href="samples/demo-elevation.json" download>${t('Grilla de ejemplo','Example grid')}</a><a href="samples/demo-layers.geojson" download>${t('GeoJSON de ejemplo','Example GeoJSON')}</a></div><p id="geo-error" role="alert"></p><button class="primary">${t('Cargar datos','Load data')} →</button></form>`);
}
function compareProjects(){
 const list=circleProjects();
 modal(t('Comparación de proyectos','Project comparison'),`<div class="compare-table"><table><thead><tr><th>${t('Proyecto','Project')}</th><th>${t('Territorio','Territory')}</th><th>${t('Etapa','Stage')}</th><th>USD</th></tr></thead><tbody>${list.map(p=>`<tr><td><button class="text-btn" data-project="${esc(p.id)}" data-close-dialog="true">${esc(p.name)}</button></td><td>${esc(countries(p))}</td><td>${esc(stage(p))}</td><td>${cash(p.amount)}</td></tr>`).join('')}</tbody></table></div><p class="muted">${t('Capital solicitado en USD · datos de muestra.','Capital sought in USD · sample data.')}</p><button class="primary" data-action="go-portfolio">${t('Abrir mesa de cartera','Open portfolio desk')} →</button>`);
}
function countryOptions(){return Object.keys(names).map(c=>`<option value="${c}">${place(c)}</option>`).join('')}
function newProject(){modal(t('Nuevo proyecto','New project'),`<form class="form" id="project-form"><label>${t('Nombre','Name')}<input name="name" required maxlength="80"></label><label>${t('Mineral','Mineral')}<input name="mineral" required></label><label>${t('Países del proyecto (selección múltiple)','Project countries (multiple selection)')}<select name="countries" multiple required>${countryOptions()}</select></label><label>${t('Domicilio del vehículo (opcional)','Vehicle domicile (optional)')}<select name="vehicleCountry"><option value="">${t('Por definir','To be defined')}</option>${countryOptions()}</select></label><label>${t('Jurisdicciones de la operación (opcional)','Operation jurisdictions (optional)')}<select name="jurisdictions" multiple>${countryOptions()}</select></label><label>${t('Etapa','Stage')}<select name="stage"><option value="Operación">Operación / Operating</option><option value="Desarrollo">Desarrollo / Development</option><option value="Exploración">Exploración / Exploration</option></select></label><label>USD<input type="number" min="1" name="amount" required></label><button class="primary">${t('Crear ficha','Create profile')}</button></form>`)}
function newCircle(){modal(t('Crear círculo','Create circle'),`<form class="form" id="circle-form"><label>${t('Nombre','Name')}<input name="name" required maxlength="80"></label><label>${t('Sector','Sector')}<select name="vertical"><option value="mining">${t('Minería','Mining')}</option><option value="agriculture">${t('Agricultura','Agriculture')}</option><option value="energy">${t('Energía','Energy')}</option></select></label><label>${t('País de lanzamiento','Launch country')}<select name="launch">${countryOptions()}</select></label><button class="primary">${t('Crear círculo','Create circle')}</button></form>`)}
let allocationDraft=[];
function editPortfolio(proposalId=null){
 const projects=circleProjects();
 if(!projects.length){modal(t('Composición de cartera','Portfolio allocation'),`<p class="muted">${t('Primero agregá proyectos al círculo.','Add projects to the circle first.')}</p>`);return}
 allocationDraft=projects.map(p=>({id:p.id,weight:state.portfolio.find(e=>e.id===p.id)?.weight||0}));
 if(!allocationDraft.some(e=>e.weight))allocationDraft[0].weight=100;
 modal(t('Distribución de cartera','Portfolio allocation'),`<form class="form allocation-form" id="allocation-form">
 <div class="allocation-preview"><div class="live-ring" id="live-ring"></div><div><div class="section-kicker">${t('EXPOSICIÓN TOTAL','TOTAL EXPOSURE')}</div><strong>100%</strong><small class="muted">${t('Ajuste en vivo','Live adjustment')}</small></div></div>
 <p class="muted">${t('Mové un control. El resto se redistribuye proporcionalmente para mantener el 100%.','Move a slider. Other weights are redistributed proportionally to maintain 100%.')}</p>
 <div class="slider-list">${allocationDraft.map((e,i)=>`<label class="slider-row" style="--accent:${colors[i%colors.length]}"><span><b>${esc(projects[i].name)}</b><output id="weight-${i}">${e.weight}%</output></span><input type="range" min="0" max="100" step="1" value="${e.weight}" data-weight="${i}" aria-label="${esc(projects[i].name)}"></label>`).join('')}</div>
 <button class="primary wide">${t('Aplicar composición','Apply allocation')} →</button></form>`);
 updateAllocation();
 if(proposalId){const i=allocationDraft.findIndex(e=>e.id===proposalId);if(i>=0&&allocationDraft[i].weight===0)redistribute(i,10)}
}
function updateAllocation(){
 let n=0;const stops=allocationDraft.map((e,i)=>{let start=n;n+=e.weight;return `${colors[i%colors.length]} ${start}% ${n}%`});
 const ring=document.querySelector('#live-ring');if(ring)ring.style.background=`conic-gradient(${stops.join(',')})`;
 allocationDraft.forEach((e,i)=>{let input=document.querySelector(`[data-weight="${i}"]`),out=document.querySelector(`#weight-${i}`);if(input){input.value=e.weight;input.style.setProperty('--fill',e.weight+'%')}if(out)out.textContent=e.weight+'%'});
}
function redistribute(index,value){
 if(allocationDraft.length===1){allocationDraft[0].weight=100;updateAllocation();return}
 const remaining=100-value, others=allocationDraft.map((e,i)=>({i,w:e.weight})).filter(e=>e.i!==index);
 const total=others.reduce((n,e)=>n+e.w,0);
 const shares=others.map(e=>({i:e.i,raw:remaining*(total?e.w/total:1/others.length)}));
 let assigned=0;shares.forEach(e=>{allocationDraft[e.i].weight=Math.floor(e.raw);assigned+=Math.floor(e.raw)});
 shares.sort((a,b)=>(b.raw%1)-(a.raw%1));
 for(let k=0;k<remaining-assigned;k++)allocationDraft[shares[k%shares.length].i].weight++;
 allocationDraft[index].weight=value;updateAllocation();
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='theme'){const root=document.documentElement;root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('circa-theme',root.dataset.theme);b.textContent=root.dataset.theme==='dark'?'☼':'☾';return}
 if(b.id==='language'){lang=lang==='es'?'en':'es';document.querySelector('.side-label').textContent=t('ESPACIO DE TRABAJO','WORKSPACE');document.querySelector('.breadcrumb').innerHTML=t('CÍRCULOS','CIRCLES')+' <span>/</span> <b>MINING INVESTMENT</b>';updateNavigationLabels();render();return}
 if(b.dataset.view||b.dataset.go){view=b.dataset.view||b.dataset.go;render();window.scrollTo(0,0);return}
 if(b.dataset.layer){let k=b.dataset.layer;terrainState.visible[k]=!terrainState.visible[k];b.classList.toggle('on',terrainState.visible[k]);document.querySelector('#terrain-canvas')?.terrainUpdate?.();return}
 if(b.dataset.feature){featuredId=b.dataset.feature;render();return}
 if(b.dataset.terrain){terrainState.layer=b.dataset.terrain;render();return}
 if(b.dataset.zoom){if(b.dataset.zoom==='reset'){terrainState.yaw=-.55;terrainState.pitch=.72;terrainState.zoom=1}else terrainState.zoom=Math.max(.65,Math.min(1.5,terrainState.zoom+(b.dataset.zoom==='in'?.1:-.1)));document.querySelector('#terrain-canvas')?.terrainUpdate?.();return}
 if(b.dataset.circle){switchCircle(b.dataset.circle);view='atlas';render();return}
 if(b.dataset.project){if(dialog.open)dialog.close();projectDetail(b.dataset.project);return}
 if(b.dataset.interest){if(!state.positions.includes(b.dataset.interest))state.positions.push(b.dataset.interest);save();render();return}
 if(b.dataset.tab){detailTab=b.dataset.tab;render();return}
 if(b.dataset.media!==undefined){mediaIndex=Number(b.dataset.media);render();return}
 if(b.dataset.mode){state.mode=b.dataset.mode;save();render();return}
 const a=b.dataset.action;
 if(a==='dismiss')dialog.close();
 if(a==='go-portfolio'){dialog.close();view='portfolio';render();return}
 if(a==='import-geo')importGeo();
 if(a==='compare')compareProjects();
 if(a==='new-project')newProject();
 if(a==='new-circle')newCircle();
 if(a==='edit-portfolio')editPortfolio();
 if(b.dataset.propose){editPortfolio(b.dataset.propose);return}
 if(a==='wallet')modal(t('Wallets de muestra','Sample wallets'),`<p class="muted">${t('Sin wallets vinculadas. La conexión con TTN estará disponible en una fase posterior.','No wallets linked. TTN integration is planned for a later phase.')}</p>`);
});
document.addEventListener('input',e=>{if(e.target.dataset.weight!==undefined){redistribute(Number(e.target.dataset.weight),Number(e.target.value));return}if(e.target.id==='search'){query=e.target.value;document.querySelector('#results').innerHTML=filtered().map(card).join('')||empty()}});
document.addEventListener('change',e=>{if(e.target.id==='media-upload'){localMedia[selectedProject] ||= []; for(const file of e.target.files){if(file.type.startsWith('image/')||file.type.startsWith('video/'))localMedia[selectedProject].push({name:file.name,type:file.type,url:URL.createObjectURL(file)})}mediaIndex=localMedia[selectedProject].length;render();return}if(e.target.id==='country'){country=e.target.value;document.querySelector('#results').innerHTML=filtered().map(card).join('')||empty()}});
document.addEventListener('submit',async e=>{
 if(e.target.id==='geo-form'){
  e.preventDefault();const f=e.target,d=new FormData(f),err=document.querySelector('#geo-error');
  try{
   const id=featuredId&&circleProjects().some(p=>p.id===featuredId)?featuredId:circleProjects()[0]?.id;
   if(!id)throw Error('Seleccioná un proyecto.');
   const prev=geoFor(id),gridFile=d.get('grid'),featuresFile=d.get('features');
   if(!gridFile?.size&&!featuresFile?.size)throw Error('Seleccioná al menos un archivo JSON.');
   const grid=gridFile?.size?validateGrid(JSON.parse(await gridFile.text())):prev?.grid;
   const features=featuresFile?.size?validateFeatures(JSON.parse(await featuresFile.text())):(prev?.features||{type:'FeatureCollection',features:[]});
   if(!grid)throw Error('Importá primero una grilla de elevación.');
   storeGeo(id,grid,features);dialog.close();render();
  }catch(error){err.textContent=error.message}
  return;
 }
 const f=e.target;if(!['project-form','circle-form','allocation-form'].includes(f.id))return;e.preventDefault();const d=new FormData(f);
 if(f.id==='project-form'){const n=String(d.get('mineral'));const s=d.get('stage');state.projects.push({id:crypto.randomUUID(),name:d.get('name'),circleId:currentCircle().id,mineral:n,en:n,countries:d.getAll('countries'),jurisdictions:d.getAll('jurisdictions'),vehicleCountry:d.get('vehicleCountry'),stage:s,stageEn:({Operación:'Operating',Desarrollo:'Development',Exploración:'Exploration'})[s],amount:Number(d.get('amount')),art:state.projects.length%4});}
 if(f.id==='circle-form')state.circles.push({id:crypto.randomUUID(),name:d.get('name'),launch:d.get('launch'),vertical:d.get('vertical')});
 if(f.id==='allocation-form'){const p=allocationDraft.filter(p=>p.weight>0);if(p.reduce((a,b)=>a+b.weight,0)!==100){document.querySelector('#form-error').textContent=t('La suma debe ser 100%.','Weights must total 100%.');return}state.portfolio=p;}
 save();dialog.close();render();
});
render();

const savedTheme=localStorage.getItem('circa-theme')||'dark';document.documentElement.dataset.theme=savedTheme;document.querySelector('#theme').textContent=savedTheme==='dark'?'☼':'☾';

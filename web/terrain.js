// Geographic viewer: WGS84 elevation grids and GeoJSON overlays.
const terrainState={yaw:-.55,pitch:.72,zoom:1,layer:'relief',visible:{concession:true,road:true,infrastructure:true,geology:true,evidence:true},feature:null};
const layerKinds=['concession','road','infrastructure','geology','evidence'];
const layerColors={concession:'#d7a4ff',road:'#ffd184',infrastructure:'#54ebd1',geology:'#ed78b6',evidence:'#8fbcff'};
let customGeo={};
try{customGeo=JSON.parse(localStorage.getItem('circa-geo-v1'))||{}}catch{}
function geoFor(id){return customGeo[id]||geoSamples[id]||null}
function validateGrid(g){
 if(g?.type!=='ElevationGrid'||g.crs!=='EPSG:4326'||g.units!=='m')throw Error('Se requiere ElevationGrid en EPSG:4326 y metros.');
 const [w,s,e,n]=g.bounds||[];
 if(![w,s,e,n].every(Number.isFinite)||w>=e||s>=n||w < -180||e > 180||s < -90||n > 90)throw Error('Límites geográficos inválidos.');
 if(!Number.isInteger(g.rows)||!Number.isInteger(g.cols)||g.rows<2||g.cols<2||g.rows>200||g.cols>200||
    !Array.isArray(g.values)||g.values.length!==g.rows||g.values.some(r=>!Array.isArray(r)||r.length!==g.cols||r.some(v=>!Number.isFinite(v))))throw Error('Grilla inválida. Máximo 200 × 200, sin NoData.');
 return g;
}
function validateFeatures(fc){
 if(fc?.type!=='FeatureCollection'||!Array.isArray(fc.features)||fc.features.length>500)throw Error('Se requiere FeatureCollection con hasta 500 elementos.');
 function pos(p){return Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90}
 function line(a){return Array.isArray(a)&&a.length>=2&&a.every(pos)}
 for(const f of fc.features){
  const g=f?.geometry,c=g?.coordinates;
  const ok=f?.type==='Feature'&&((g.type==='Point'&&pos(c))||(g.type==='LineString'&&line(c))||(g.type==='Polygon'&&Array.isArray(c)&&c.length&&c.every(r=>line(r)&&r.length>=4)));
  if(!ok||!layerKinds.includes(f.properties?.kind))throw Error('Geometría o tipo de capa no compatible.');
 }
 return fc;
}
function storeGeo(id,grid,features){
 validateGrid(grid);validateFeatures(features);
 const [w,s,e,n]=grid.bounds;
 function within(c){return typeof c[0]==='number'?c[0]>=w&&c[0]<=e&&c[1]>=s&&c[1]<=n:c.every(within)}
 if(features.features.some(f=>!within(f.geometry.coordinates)))throw Error('Hay elementos fuera de los límites de la grilla.');
 const next={...customGeo,[id]:{grid:validateGrid(grid),features:validateFeatures(features),sample:false}};
 localStorage.setItem('circa-geo-v1',JSON.stringify(next));customGeo=next;
}
function mountTerrain(){
 const canvas=document.querySelector('#terrain-canvas');if(!canvas)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const data=geoFor(canvas.dataset.project);
 let width=0,height=0,drag=null,hit=[];
 const size=()=>{const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);width=r.width;height=r.height;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()};
 if(!data){canvas.setAttribute('aria-label','Sin grilla de elevación');return}
 const g=data.grid,[west,south,east,north]=g.bounds;
 const lat=(north+south)/2,lon=(east+west)/2;
 const mx=111320*Math.cos(lat*Math.PI/180),mz=110574;
 const span=Math.max((east-west)*mx,(north-south)*mz);
 const norm=2.44/span;
 let min=Infinity,max=-Infinity;
 for(const row of g.values)for(const v of row){min=Math.min(min,v);max=Math.max(max,v)}
 const exaggeration=1.8;
 const world=(lonLat,elev)=>[(lonLat[0]-lon)*mx*norm,(elev-min)*norm*exaggeration,(lat-lonLat[1])*mz*norm];
 function elevation(lonLat){
  let x=Math.max(0,Math.min(g.cols-1,(lonLat[0]-west)/(east-west)*(g.cols-1)));
  let y=Math.max(0,Math.min(g.rows-1,(north-lonLat[1])/(north-south)*(g.rows-1)));
  const x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(x0+1,g.cols-1),y1=Math.min(y0+1,g.rows-1);
  const a=x-x0,b=y-y0;
  return (g.values[y0][x0]*(1-a)+g.values[y0][x1]*a)*(1-b)+(g.values[y1][x0]*(1-a)+g.values[y1][x1]*a)*b;
 }
 const N=Math.min(60,g.cols-1),M=Math.min(48,g.rows-1);
 const mesh=Array.from({length:M+1},(_,j)=>Array.from({length:N+1},(_,i)=>{
  const ll=[west+(east-west)*i/N,north-(north-south)*j/M];return world(ll,elevation(ll))
 }));
 function project(v){
  let [x,y,z]=v;const c=Math.cos(terrainState.yaw),s=Math.sin(terrainState.yaw);
  const xx=x*c-z*s,zz=x*s+z*c;
  const scale=Math.min(width/3.35,height/2.25)*terrainState.zoom;
  const perspective=1/(1+zz*.13);
  return [width*.51+xx*scale*perspective,height*.64+(zz*Math.sin(terrainState.pitch)-y*Math.cos(terrainState.pitch))*scale*perspective,zz];
 }
 function draw(){
  if(!width||!height)return;
  ctx.clearRect(0,0,width,height);hit=[];
  const bg=ctx.createRadialGradient(width*.52,height*.40,5,width*.52,height*.5,width*.65);
  bg.addColorStop(0,'#203b60');bg.addColorStop(.52,'#111f39');bg.addColorStop(1,'#0a1428');
  ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);ctx.strokeStyle='#7ea9df16';ctx.lineWidth=1;
  for(let x=0;x<width;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke()}
  for(let y=0;y<height;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke()}
  const cells=[];
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){
   const raw=[mesh[j][i],mesh[j][i+1],mesh[j+1][i+1],mesh[j+1][i]],pts=raw.map(project);
   cells.push({pts,e:raw.reduce((n,v)=>n+v[1],0)/4,depth:pts.reduce((n,p)=>n+p[2],0)/4});
  }
  cells.sort((a,b)=>b.depth-a.depth);
  const palette=terrainState.layer==='geology'?[[36,43,66],[55,63,90],[86,90,123],[123,126,153],[183,184,200]]:terrainState.layer==='elevation'?[[24,53,86],[39,94,137],[67,150,188],[138,203,212],[227,242,216]]:[[23,52,78],[34,88,117],[39,133,143],[89,199,191],[158,229,213]];
  const maxY=Math.max(.00001,(max-min)*norm*exaggeration);
  for(const cell of cells){
   const f=Math.max(0,Math.min(.999,cell.e/maxY))*4,k=Math.floor(f),u=f-k;
   const col=palette[k].map((v,i)=>Math.round(v*(1-u)+palette[k+1][i]*u));
   ctx.beginPath();cell.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
   ctx.fillStyle='rgb('+col.join(',')+')';ctx.fill();ctx.strokeStyle='rgba(137,233,240,.20)';ctx.lineWidth=.55;ctx.stroke();
  }
  function screen(ll){return project(world(ll,elevation(ll)+Math.max(1,(max-min)*.012)))}
  function trace(coords,close,color,feature){
   const pts=coords.map(screen);ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
   if(close){ctx.closePath();ctx.fillStyle=color+(terrainState.layer==='geology'&&feature.properties.kind==='geology'?'70':'28');ctx.fill()}
   ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
   for(let i=1;i<pts.length;i++)hit.push({a:pts[i-1],b:pts[i],feature});
  }
  for(const feature of data.features.features){
   const kind=feature.properties.kind;if(!terrainState.visible[kind])continue;
   const color=layerColors[kind],geom=feature.geometry;
   if(geom.type==='Polygon')geom.coordinates.forEach(r=>trace(r,true,color,feature));
   if(geom.type==='LineString')trace(geom.coordinates,false,color,feature);
   if(geom.type==='Point'){
    const p=screen(geom.coordinates);ctx.beginPath();ctx.arc(p[0],p[1],8,0,Math.PI*2);ctx.fillStyle=color+'55';ctx.fill();
    ctx.beginPath();ctx.arc(p[0],p[1],3.5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();hit.push({a:p,b:p,feature});
   }
  }
 }
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging')});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;terrainState.yaw+=(e.clientX-drag.x)*.009;terrainState.pitch=Math.max(.35,Math.min(1.1,terrainState.pitch+(e.clientY-drag.y)*.004));drag.x=e.clientX;drag.y=e.clientY;draw()});
 canvas.addEventListener('pointerup',e=>{
  if(drag&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<5){
   const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
   let best=null,dist=12;
   for(const h of hit){const dx=h.b[0]-h.a[0],dy=h.b[1]-h.a[1],d=dx*dx+dy*dy;
    const t=d?Math.max(0,Math.min(1,((x-h.a[0])*dx+(y-h.a[1])*dy)/d)):0;
    const delta=Math.hypot(x-h.a[0]-t*dx,y-h.a[1]-t*dy);if(delta<dist){dist=delta;best=h.feature}}
   if(best){terrainState.feature=best.properties;showFeature(best.properties)}
  }end();
 });
 function end(){drag=null;canvas.classList.remove('dragging')}
 canvas.addEventListener('pointercancel',end);
 canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')terrainState.yaw-=.12;if(e.key==='ArrowRight')terrainState.yaw+=.12;if(e.key==='ArrowUp')terrainState.zoom=Math.min(1.5,terrainState.zoom+.1);if(e.key==='ArrowDown')terrainState.zoom=Math.max(.65,terrainState.zoom-.1);draw()});
 const observer=new ResizeObserver(()=>{if(canvas.isConnected)size();else observer.disconnect()});observer.observe(canvas);size();canvas.terrainUpdate=draw;
}
function showFeature(p){
 modal(p.name||t('Elemento territorial','Terrain feature'),`<div class="feature-info"><span class="badge">${esc(p.kind)}</span><p>${esc(p.evidence||t('Sin evidencia asociada','No evidence linked'))}</p><p class="muted">${esc(p.description||'')}</p></div>`);
}

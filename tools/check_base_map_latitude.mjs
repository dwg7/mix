// Check which latitude the public base map (osm-world-base-mlt) was cut by.
// It reads one order-12 base tile over Tallinn Old Town, decodes its roads two ways
// (G: geodetic latitude as in the EqualTiles spec; A: authalic latitude), and measures
// each road vertex's distance to the nearest road in our Overture Tallinn bundle.
// Run: node tools/check_base_map_latitude.mjs    (needs network; read-only Range requests)
// Record: documents/runs/base-map-latitude-and-seam.md
import {EqualTilesArchive, decodeVectorTile, isMlt, planeToLonLat, lonLatToPlane, FACE_OFFSET} from '../docs/vendor/equaltiles/index.js';
const base=new EqualTilesArchive('https://tiles.equaltiles.org/osm-world-base-mlt');
const ours=new EqualTilesArchive('https://data.source.coop/smartmaps/foil4gr1/mix/overture-tallinn-1');
const dec=raw=>decodeVectorTile(raw,isMlt(raw));
const toLL=(face,k,ix,iy,p)=>{const n=2**k,[ou,ov]=FACE_OFFSET[face];return planeToLonLat(ou+(ix+p.x/4096)/n, ov+(iy+p.y/4096)/n);};
// base tile at order 12 containing Tallinn Old Town (G)
const [u,v]=lonLatToPlane(24.7453,59.4370); const k=12,n=2**k; const ix=Math.floor((u-1)*n), iy=Math.floor(v*n);
const braw=await base.readRaw(0,k,ix,iy); const bl=dec(braw).find(l=>l.name==='roads');
const kinds={}; for(const f of bl.features){const kd=f.properties?.kind??'?'; kinds[kd]=(kinds[kd]||0)+1;}
console.log('base order12 tile',ix,iy,'roads',bl.features.length,JSON.stringify(kinds));
// our Overture order-16 tiles under that tile: 16x16 children
const K=16, m=2**(K-k), lines=[]; let read=0, have=0; const haveSet=new Set();
const tasks=[]; for(let a=0;a<m;a++)for(let b=0;b<m;b++)tasks.push([ix*m+a,iy*m+b]);
await Promise.all(tasks.map(async([cx,cy])=>{ let raw; try{raw=await ours.readRaw(0,K,cx,cy);}catch(e){return;} read++; if(!raw)return; have++; haveSet.add(cx+','+cy);
  const tl=dec(raw).find(l=>l.name==='transport'); if(!tl)return;
  for(const f of tl.features){ if(f.type===2) continue; for(const part of f.parts) if(part.length>=2) lines.push(part.map(p=>toLL(0,K,cx,cy,p))); } }));
console.log('our order-16 child tiles with data',have,'transport lines',lines.length);
// metres, local equirectangular around Tallinn
const lat0=59.437*Math.PI/180, mx=111320*Math.cos(lat0), my=110574;
const P=ll=>[ll[0]*mx,ll[1]*my];
const segs=[]; for(const ln of lines){const q=ln.map(P); for(let i=0;i+1<q.length;i++) segs.push([q[i],q[i+1]]);}
const dist=(p,[a,b])=>{const dx=b[0]-a[0],dy=b[1]-a[1];const L=dx*dx+dy*dy;let t=L?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-(a[0]+t*dx),p[1]-(a[1]+t*dy));};
const e2=0.00669437999014, e=Math.sqrt(e2), qp=1-((1-e2)/(2*e))*Math.log((1-e)/(1+e));
const authOf=g=>{const s=Math.sin(g*Math.PI/180);const q=(1-e2)*(s/(1-e2*s*s)-(1/(2*e))*Math.log((1-e*s)/(1+e*s)));return Math.asin(q/qp)*180/Math.PI;};
const geoOf=b=>{let lo=-90,hi=90;for(let i=0;i<60;i++){const mm=(lo+hi)/2;authOf(mm)<b?lo=mm:hi=mm;}return (lo+hi)/2;};
function stats(label,mapLat){ const d=[]; for(const f of bl.features){ if(f.type===2) continue; for(const part of f.parts) for(const p of part){ const cx=ix*m+Math.min(m-1,Math.floor(p.x/4096*m)), cy=iy*m+Math.min(m-1,Math.floor(p.y/4096*m)); if(!haveSet.has(cx+','+cy)) continue; const ll=toLL(0,k,ix,iy,p); const w=[ll[0],mapLat(ll[1])]; const q=P(w);
   // only points inside the area where our data exist: near any segment bbox
   let best=1e9; for(const s of segs){ const dd=dist(q,s); if(dd<best)best=dd; } d.push(best);} }
  d.sort((a,b)=>a-b); const med=d[Math.floor(d.length/2)], p90=d[Math.floor(d.length*.9)];
  console.log(label,'base road vertices',d.length,'median dist to nearest Overture road m',med.toFixed(1),'p90',p90.toFixed(1),'share within 15 m',(d.filter(x=>x<=15).length/d.length*100).toFixed(0)+'%'); }
stats('decode as G (geodetic, as the SPEC)',x=>x);
stats('decode as A (authalic -> geodetic)  ',geoOf);

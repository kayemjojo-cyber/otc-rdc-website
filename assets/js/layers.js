// =====================================================================
// "Votre site, protégé couche par couche": a clean axonometric drawing of six site types
// (fine paper lines on ink, service colours for the five protection layers). Pure SVG, no library.
// Accueil (data-mode="teaser"): the layers light up one by one when the band comes into view.
// Expérience (data-mode="pin"): on desktop the band is pinned and each scroll step adds a layer
// (ScrollTrigger, through OTC_motion); on touch screens the reader taps through the layers.
// "Concevoir mon installation" opens the designer with the same site type preloaded.
// Drawings are illustrations of typical sites, not of real clients.
// =====================================================================
(()=>{
const L=(s,...a)=>window.OTC_t?OTC_t(s,...a):s.replace(/\{(\d)\}/g,(x,i)=>a[+i]);
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const ORDER=['perim','video','alarme','acces','reseau'];
const COL={perim:'#F0A65A',video:'#9DB4FF',alarme:'#FF8F86',acces:'#6FD3A8',reseau:'#5FD0DC'};
const LN='rgba(244,240,232,.72)',LN2='rgba(244,240,232,.32)',LN3='rgba(244,240,232,.13)';
const TOP='#1F2839',RIGHT='#182030',FRONT='#141B29';
const C30=Math.cos(Math.PI/6),S30=.5;
// score weights (same as the security score; Bureaux added for this overview)
const WT=Object.assign({maison:[20,20,25,10,10,15],commerce:[10,25,20,15,15,15],entrepot:[20,20,15,15,15,15],banque:[5,20,20,20,20,15],mine:[20,20,10,20,15,15]},window.OTC_WT||{},{bureaux:[10,20,20,25,15,10]});
const DZ={maison:'residence',commerce:'commerce',entrepot:'entrepot',banque:'banque',mine:'mine',bureaux:'bureaux'};

// ---------- sites (metres; x = east, y = south, z = up) ----------
const fenceRect=(W,D,side,a,b)=>{ // perimeter with a gate gap on one side: side 'S' (y=D) or 'E' (x=W)
 const s=[];if(side==='S'){s.push([0,0,W,0],[W,0,W,D],[W,D,b,D],[a,D,0,D],[0,D,0,0]);return{seg:s,gate:[[a,D,b,D]]}}
 s.push([0,0,W,0],[W,0,W,a],[W,b,W,D],[W,D,0,D],[0,D,0,0]);return{seg:s,gate:[[W,a,W,b]]}};
const SITES={
 maison:{W:30,D:24,Z:7,n:'Maison',
  ground:[{r:[0,0,30,24],f:'#15211D'},{r:[21,14,6,10],f:'#1B2230'},{r:[-3,24,36,4.5],f:'#1B2230',road:1},{r:[4,14,15,1.6],f:'#1B2230'},{r:[5,16.4,9,4],f:'#173246',pool:1}],
  boxes:[{x:4,y:4,w:15,d:10,h:3.4,roof:2.6,win:{n:1,k:'house'}},{x:21,y:6,w:6,d:8,h:3,door:[{f:'front',x:.8,w:4.4,h:2.4}]}],
  trees:[[2,20,1.6],[27.5,2.8,1.8],[16.5,21,1.3],[2,3,1.4]],
  labels:[[9.5,18.4,0,'Piscine'],[24,10,3,'Garage']],
  fence:fenceRect(30,24,'S',21,27),
  cams:[{x:19,y:14,z:3.2,a:62,r:11,f:90},{x:4,y:14,z:3.2,a:115,r:10,f:90},{x:27,y:6,z:3,a:-50,r:7,f:90},{x:4,y:4,z:3.2,a:-140,r:7,f:90}],
  det:[[8,7,4.4],[15,10,4.4],[24,10,3]],acc:[[11,14,1.1],[21,24,1.2]],
  net:{rack:[6,12.6],dish:[25.5,8,3],paths:[[[7,13],[7,15.4],[20,15.4],[20,12],[21,12]],[[11,15.4],[11,22],[21,22],[21,24]]]}},
 commerce:{W:40,D:30,Z:8,n:'Commerce',
  ground:[{r:[0,0,40,30],f:'#171E2C'},{r:[2,18,36,12],f:'#1B2230',park:[4,36,23,30,2.6]},{r:[-3,30,46,4.5],f:'#1B2230',road:1},{r:[3,15,26,2],f:'#1D2433'}],
  boxes:[{x:4,y:3,w:24,d:12,h:4.8,win:{n:1,k:'shop'}},{x:6,y:15,w:20,d:1.5,h:.35,z0:3.3},{x:29,y:3,w:8,d:9,h:3.6,door:[{f:'front',x:1.5,w:4,h:2.8}]},
   {x:6,y:24.5,w:1.9,d:4.2,h:1.4,car:1},{x:11.2,y:24.5,w:1.9,d:4.2,h:1.4,car:1},{x:24.2,y:24.5,w:1.9,d:4.2,h:1.4,car:1}],
  labels:[[16,9,4.8,'Magasin'],[33,7.5,3.6,'Réserve'],[19,21.2,0,'Parking']],
  fence:fenceRect(40,30,'S',28,36),
  cams:[{x:4,y:15,z:4.5,a:60,r:14,f:90},{x:28,y:15,z:4.5,a:120,r:14,f:90},{x:16,y:15,z:4.5,a:90,r:11,f:100},{x:37,y:3,z:3.4,a:-40,r:8,f:90},{x:16,y:9,z:4.6,a:90,r:5,f:100}],
  det:[[10,8,4.8],[22,8,4.8],[33,7,3.6]],acc:[[16,15,1.1],[33,12,1.1],[28,30,1.2]],
  net:{rack:[31,5],dish:[8,6,4.8],paths:[[[33,12],[33,17.4],[16,17.4],[16,15]],[[30,17.4],[30,30]]]}},
 entrepot:{W:70,D:50,Z:10,n:'Entrepôt',
  ground:[{r:[0,0,70,50],f:'#171E2C'},{r:[0,30,70,20],f:'#1B2230'},{r:[-3,50,76,5],f:'#1B2230',road:1},{r:[0,0,70,4],f:'#15211D'}],
  boxes:[{x:6,y:6,w:40,d:24,h:9,rib:4,door:[{f:'front',x:4,w:4.5,h:4.5},{f:'front',x:12,w:4.5,h:4.5},{f:'front',x:20,w:4.5,h:4.5},{f:'front',x:28,w:4.5,h:4.5}]},
   {x:48,y:6,w:14,d:10,h:6.6,win:{n:2,k:'grid'}},{x:58,y:40,w:4,d:4,h:3,win:{n:1,k:'band'}},
   {x:10,y:31,w:2.8,d:10,h:3.6},{x:10,y:41.2,w:2.8,d:2.6,h:2.9},{x:26,y:31,w:2.8,d:10,h:3.6},{x:26,y:41.2,w:2.8,d:2.6,h:2.9}],
  labels:[[26,18,9,'Entrepôt'],[55,11,6.6,'Bureaux'],[60,42,3,'Poste de garde'],[40,34,0,'Quai de chargement']],
  fence:fenceRect(70,50,'S',50,58),
  cams:[{x:6,y:30,z:8,a:125,r:16,f:90},{x:46,y:30,z:8,a:55,r:16,f:90},{x:26,y:30,z:8,a:90,r:17,f:100},{x:6,y:6,z:8,a:-135,r:12,f:90},{x:46,y:6,z:8,a:-60,r:12,f:90},{x:63,y:46,z:6,r:17,f:360}],
  det:[[14,14,9],[26,20,9],[38,14,9],[55,11,6.6]],acc:[[55,16,1.1],[46,25,1.1],[58,42,1.1],[50,50,1.2]],
  net:{rack:[50,8],dish:[59,8.5,6.6],paths:[[[53,16],[53,35],[60,35],[60,40]],[[48,21],[46,21]],[[53,35],[53,50]]]}},
 banque:{W:46,D:36,Z:12,n:'Banque',
  ground:[{r:[0,0,46,36],f:'#171E2C'},{r:[5,21,28,9],f:'#1D2433'},{r:[34,4,10,14],f:'#1B2230',park:[34,44,4,10,2.5]},{r:[-3,36,52,4.5],f:'#1B2230',road:1},{r:[0,0,46,3],f:'#15211D'}],
  boxes:[{x:6,y:5,w:26,d:16,h:8.6,win:{n:2,k:'grid'}},
   {x:9,y:22,w:.8,d:.8,h:7},{x:15,y:22,w:.8,d:.8,h:7},{x:21.4,y:22,w:.8,d:.8,h:7},{x:27.4,y:22,w:.8,d:.8,h:7},{x:7.5,y:21,w:23,d:3,h:.6,z0:7},
   {x:36,y:24,w:3.2,d:2.4,h:2.6},{x:36,y:12,w:1.9,d:4.2,h:1.4,car:1},{x:41,y:5,w:1.9,d:4.2,h:1.4,car:1}],
  labels:[[19,13,8.6,'Banque'],[37.6,25.2,2.6,'DAB'],[39,16.5,0,'Parking']],
  fence:fenceRect(46,36,'S',35,44),
  cams:[{x:19,y:21,z:7,a:90,r:13,f:100},{x:6,y:21,z:8,a:130,r:11,f:90},{x:32,y:21,z:8,a:50,r:13,f:90},{x:6,y:5,z:8,a:-135,r:9,f:90},{x:32,y:5,z:8,a:-40,r:10,f:90},{x:37.6,y:26.4,z:2.6,a:90,r:5,f:80}],
  det:[[10,9,8.6],[19,12,8.6],[27,16,8.6]],acc:[[19,21,1.1],[32,10,1.1],[10,9,8.6],[35,36,1.2]],
  net:{rack:[8,18],dish:[28,8,8.6],paths:[[[19,21],[19,30.5],[37,30.5],[37,26.4]],[[32,10],[33,10],[33,33],[35,33],[35,36]]]}},
 mine:{W:120,D:90,Z:26,n:'Site minier',
  ground:[{r:[0,0,120,90],f:'#1C1D22'},{poly:[[0,66],[120,50],[120,58],[0,74]],f:'#23242A',road:1},{r:[78,6,26,18],f:'#1A1E28'}],
  boxes:[{x:52,y:10,w:24,d:14,h:8,rib:4,door:[{f:'front',x:4,w:6,h:5.5},{f:'front',x:13,w:6,h:5.5}]},{x:82,y:10,w:18,d:10,h:4.5,win:{n:1,k:'band'}},
   {x:8,y:46,w:26,d:16,h:7,rib:4},{x:104,y:72,w:5,d:5,h:3,win:{n:1,k:'band'}},{x:38,y:14,w:8,d:8,h:5},
   {x:44,y:62,w:9,d:4.4,h:3.8},{x:72,y:54,w:9,d:4.4,h:3.8}],
  tower:[30,20,24],piles:[[64,44,12,9],[92,40,7,5]],
  labels:[[30,20,25.5,'Chevalement'],[64,17,8,'Atelier'],[91,15,4.5,'Bureaux'],[21,54,7,'Entrepôt'],[64,44,9,'Stock de minerai'],[106.5,74.5,3,'Poste de garde'],[18,73,0,"Piste d'accès"]],
  fence:{seg:[[0,0,120,0],[120,0,120,50],[120,58,120,90],[120,90,0,90],[0,90,0,74],[0,66,0,0]],gate:[[120,50,120,58],[0,66,0,74]]},
  cams:[{x:30,y:20,z:20,r:28,f:360},{x:76,y:24,z:7,a:60,r:20,f:90},{x:50,y:58,z:8,a:-25,r:26,f:70},{x:116,y:62,z:6,r:15,f:360},{x:34,y:62,z:6,a:60,r:18,f:90},{x:82,y:20,z:4,a:135,r:13,f:90}],
  det:[[64,16,8],[90,14,4.5],[20,54,7]],acc:[[91,20,1.1],[64,24,1.1],[104,74,1.1],[120,54,1.2]],
  net:{rack:[85,12],dish:[96,13,4.5],paths:[[[91,20],[91,30],[30,30],[30,24]],[[91,30],[104,30],[104,72]],[[64,24],[64,30]]]}},
 bureaux:{W:44,D:36,Z:22,n:'Bureaux',
  ground:[{r:[0,0,44,36],f:'#171E2C'},{r:[30,14,12,18],f:'#1B2230',park:[30,42,14,32,2.6]},{r:[-3,36,50,4.5],f:'#1B2230',road:1},{r:[2,24,24,8],f:'#15211D'}],
  boxes:[{x:8,y:5,w:20,d:14,h:19,win:{n:5,k:'grid'}},{x:12,y:19,w:12,d:2.6,h:.4,z0:3.4},{x:32,y:5,w:6,d:5,h:2.6},
   {x:32,y:16,w:1.9,d:4.2,h:1.4,car:1},{x:37,y:22.5,w:1.9,d:4.2,h:1.4,car:1}],
  trees:[[5,28,1.5],[12,29,1.3],[20,28.5,1.5]],
  labels:[[18,12,19,'Bureaux'],[35,7.5,2.6,'Groupe électrogène'],[36,30,0,'Parking']],
  fence:fenceRect(44,36,'S',30,38),
  cams:[{x:18,y:19,z:3.3,a:90,r:11,f:100},{x:8,y:19,z:6,a:130,r:12,f:90},{x:28,y:19,z:6,a:50,r:13,f:90},{x:8,y:5,z:6,a:-135,r:9,f:90},{x:28,y:5,z:6,a:-45,r:9,f:90},{x:42,y:14,z:5,a:110,r:13,f:90}],
  det:[[14,10,19],[22,14,19],[35,7.5,2.6]],acc:[[18,19,1.1],[30,36,1.2],[28,12,1.1]],
  net:{rack:[10,16],dish:[24,8,19],paths:[[[18,19],[18,22.5],[30,22.5],[30,36]],[[28,8],[32,8]]]}}
};

// ---------- drawing ----------
const VW=1000,VH=640,PAD=34;
const draw=key=>{const S=SITES[key];const W=S.W,D=S.D,Z=S.Z;
 const minX=-D*C30,maxX=W*C30,minY=-Z,maxY=(W+D)*S30+3;
 const k=Math.min((VW-2*PAD)/(maxX-minX),(VH-2*PAD)/(maxY-minY));
 const ox=(VW-(maxX-minX)*k)/2-minX*k,oy=(VH-(maxY-minY)*k)/2-minY*k;
 const P=(x,y,z=0)=>[((x-y)*C30*k+ox).toFixed(1),(((x+y)*S30-z)*k+oy).toFixed(1)];
 const d=(pts,close=true)=>'M'+pts.map(p=>P(...p).join(' ')).join('L')+(close?'Z':'');
 const poly=(pts,f,s=LN,w=1,x='')=>`<path d="${d(pts)}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"${x}/>`;
 const line=(pts,s=LN,w=1,x='')=>`<path d="${d(pts,false)}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
 const circ=(cx,cy,z,r,n=28)=>Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2;return[cx+r*Math.cos(t),cy+r*Math.sin(t),z]});
 let g='',b='',lay={perim:'',video:'',alarme:'',acces:'',reseau:''},lab='';
 // ground
 S.ground.forEach(o=>{const pts=o.poly?o.poly.map(p=>[p[0],p[1],0]):[[o.r[0],o.r[1],0],[o.r[0]+o.r[2],o.r[1],0],[o.r[0]+o.r[2],o.r[1]+o.r[3],0],[o.r[0],o.r[1]+o.r[3],0]];
  g+=poly(pts,o.f,o.road?LN3:LN3,o.road?.8:.8);
  if(o.road&&!o.poly){const y=o.r[1]+o.r[3]/2;g+=line([[o.r[0],y,0],[o.r[0]+o.r[2],y,0]],LN3,1,' stroke-dasharray="6 7"')}
  if(o.road&&o.poly){const p=o.poly;g+=line([[(p[0][0]+p[3][0])/2,(p[0][1]+p[3][1])/2,0],[(p[1][0]+p[2][0])/2,(p[1][1]+p[2][1])/2,0]],LN3,1,' stroke-dasharray="6 7"')}
  if(o.pool)g+=poly([[o.r[0]+.5,o.r[1]+.5,0],[o.r[0]+o.r[2]-.5,o.r[1]+.5,0],[o.r[0]+o.r[2]-.5,o.r[1]+o.r[3]-.5,0],[o.r[0]+.5,o.r[1]+o.r[3]-.5,0]],'none',LN2,.7);
  if(o.park){const[x0,x1,y0,y1,s]=o.park;for(let x=x0;x<=x1+.01;x+=s)g+=line([[x,y0,0],[x,y0+(y1-y0)*.45,0]],LN2,.7)}});
 // plot outline and a fine 5 m ground grid
 let gr='';for(let x=5;x<W;x+=5)gr+=d([[x,0,0],[x,D,0]],false);for(let y=5;y<D;y+=5)gr+=d([[0,y,0],[W,y,0]],false);
 g+=`<path d="${gr}" stroke="rgba(244,240,232,.045)" stroke-width=".7" fill="none"/>`+poly([[0,0,0],[W,0,0],[W,D,0],[0,D,0]],'none',LN2,1);
 // objects sorted back to front
 const objs=[];
 S.boxes.forEach(o=>objs.push({o,t:'box',s:o.x+o.w/2+o.y+o.d/2}));
 (S.trees||[]).forEach(o=>objs.push({o,t:'tree',s:o[0]+o[1]}));
 (S.piles||[]).forEach(o=>objs.push({o,t:'pile',s:o[0]+o[1]}));
 if(S.tower)objs.push({o:S.tower,t:'tower',s:S.tower[0]+S.tower[1]});
 objs.sort((a,b)=>a.s-b.s);
 const box=o=>{const{x,y,w,d:dd,h}=o,z0=o.z0||0,z1=z0+h;let s='';
  const front=[[x,y+dd,z0],[x+w,y+dd,z0],[x+w,y+dd,z1],[x,y+dd,z1]],right=[[x+w,y,z0],[x+w,y+dd,z0],[x+w,y+dd,z1],[x+w,y,z1]],top=[[x,y,z1],[x+w,y,z1],[x+w,y+dd,z1],[x,y+dd,z1]];
  const lw=o.car?.6:1;s+=poly(front,FRONT,LN,lw)+poly(right,RIGHT,LN,lw);
  if(o.roof){const r=o.roof,ym=y+dd/2;s+=poly([[x,y,z1],[x+w,y,z1],[x+w,ym,z1+r],[x,ym,z1+r]],TOP,LN,1)+poly([[x+w,y,z1],[x+w,y+dd,z1],[x+w,ym,z1+r]],RIGHT,LN,1)+poly([[x,ym,z1+r],[x+w,ym,z1+r],[x+w,y+dd,z1],[x,y+dd,z1]],TOP,LN,1)}
  else{s+=poly(top,TOP,LN,lw);if(h>2&&!o.car)s+=poly([[x+.5,y+.5,z1],[x+w-.5,y+.5,z1],[x+w-.5,y+dd-.5,z1],[x+.5,y+dd-.5,z1]],'none',LN3,.7)}
  if(o.rib){let r='';for(let i=o.rib;i<w;i+=o.rib)r+=d([[x+i,y+dd,z0],[x+i,y+dd,z1]],false);for(let i=o.rib;i<dd;i+=o.rib)r+=d([[x+w,y+i,z0],[x+w,y+i,z1]],false);s+=`<path d="${r}" stroke="${LN3}" stroke-width=".7" fill="none"/>`}
  (o.door||[]).forEach(q=>{const a=x+q.x,b2=a+q.w;s+=poly([[a,y+dd,z0],[b2,y+dd,z0],[b2,y+dd,z0+q.h],[a,y+dd,z0+q.h]],'#10161F',LN2,.7);let r='';for(let zz=.6;zz<q.h;zz+=.6)r+=d([[a,y+dd,z0+zz],[b2,y+dd,z0+zz]],false);s+=`<path d="${r}" stroke="${LN3}" stroke-width=".6" fill="none"/>`});
  if(o.win){const n=o.win.n,fh=h/n;let r='';
   for(let f=0;f<n;f++){const za=z0+f*fh+fh*.32,zb=z0+f*fh+fh*.74;
    if(o.win.k==='shop'){r+=d([[x+1,y+dd,.4],[x+w-1,y+dd,.4],[x+w-1,y+dd,h*.72],[x+1,y+dd,h*.72]]);for(let i=x+1+2.75;i<x+w-1;i+=2.75)r+=d([[i,y+dd,.4],[i,y+dd,h*.72]],false);continue}
    if(o.win.k==='band'){r+=d([[x+.6,y+dd,za],[x+w-.6,y+dd,za],[x+w-.6,y+dd,zb],[x+.6,y+dd,zb]])+d([[x+w,y+.6,za],[x+w,y+dd-.6,za],[x+w,y+dd-.6,zb],[x+w,y+.6,zb]]);continue}
    const sw=o.win.k==='house'?2.2:1.6;
    for(let i=x+1;i+sw<=x+w-.6;i+=sw*1.7)r+=d([[i,y+dd,za],[i+sw,y+dd,za],[i+sw,y+dd,zb],[i,y+dd,zb]]);
    for(let i=y+1;i+sw<=y+dd-.6;i+=sw*1.7)r+=d([[x+w,i,za],[x+w,i+sw,za],[x+w,i+sw,zb],[x+w,i,zb]])}
   s+=`<path d="${r}" stroke="${LN2}" stroke-width=".7" fill="rgba(157,180,255,.05)"/>`}
  return s};
 const tree=([x,y,r])=>line([[x,y,0],[x,y,2.4]],LN2,1)+poly(circ(x,y,3.4,r,20),'#17251F',LN2,.8);
 const pile=([x,y,r,h])=>{const base=circ(x,y,0,r,32).map(p=>P(...p));let l=base[0],rr=base[0];base.forEach(p=>{if(+p[0]<+l[0])l=p;if(+p[0]>+rr[0])rr=p});const ap=P(x,y,h);
  return `<path d="M${base.map(p=>p.join(' ')).join('L')}Z" fill="#20222A" stroke="${LN2}" stroke-width=".8"/><path d="M${l.join(' ')}L${ap.join(' ')}L${rr.join(' ')}Z" fill="#262830" stroke="${LN}" stroke-width="1" stroke-linejoin="round"/>`};
 const tower=([x,y,h])=>{const a=3,t=1.4;const B=[[x-a,y-a],[x+a,y-a],[x+a,y+a],[x-a,y+a]],T=[[x-t,y-t],[x+t,y-t],[x+t,y+t],[x-t,y+t]];let s='';
  const at=(i,f)=>[B[i][0]+(T[i][0]-B[i][0])*f,B[i][1]+(T[i][1]-B[i][1])*f,h*f];
  for(let i=0;i<4;i++)s+=line([at(i,0),at(i,1)],LN,1.1);
  for(let f=0;f<1;f+=1/6){const f2=f+1/6;for(let i=0;i<4;i++){const j=(i+1)%4;s+=line([at(i,f),at(j,f2)],LN2,.7)+line([at(i,f2),at(j,f2)],LN2,.7)}}
  const sh=Array.from({length:24},(_,i)=>{const q=i/24*Math.PI*2;return[x,y+1.6*Math.cos(q),h+1.4+1.6*Math.sin(q)]});s+=poly(sh,'none',LN,1);
  return s};
 objs.forEach(({o,t})=>{b+=t==='box'?box(o):t==='tree'?tree(o):t==='pile'?pile(o):tower(o)});
 // ---------- layers ----------
 // Périmètre: posts, three wires, glow; barrier arm at the gate(s)
 const wire=(x1,y1,x2,y2)=>{const len=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.round(len/3.2));let s='',gw='';
  for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;s+=d([[x,y,0],[x,y,2.5]],false)}
  [.9,1.7,2.5].forEach(z=>gw+=d([[x1,y1,z],[x2,y2,z]],false));
  return{posts:s,w:gw}};
 let ps='',ws='';S.fence.seg.forEach(q=>{const r=wire(...q);ps+=r.posts;ws+=r.w});
 lay.perim+=`<path d="${ws}" stroke="${COL.perim}" stroke-width="3" opacity=".35" fill="none" class="glow"/><path d="${ps}" stroke="${COL.perim}" stroke-width=".9" opacity=".8" fill="none"/><path d="${ws}" stroke="${COL.perim}" stroke-width="1" fill="none"/>`;
 S.fence.gate.forEach(([x1,y1,x2,y2])=>{lay.perim+=line([[x1,y1,0],[x1,y1,1.2]],COL.perim,2)+line([[x1,y1,1.1],[x2,y2,1.1]],COL.perim,2.4,' stroke-dasharray="5 4"')});
 // Vidéo: coverage cones on the ground, camera bodies at their mounting height
 S.cams.forEach(c=>{let pts;if(c.f>=360)pts=circ(c.x,c.y,0,c.r,40);else{const a=c.a*Math.PI/180,h=c.f*Math.PI/360;pts=[[c.x,c.y,0]];for(let i=0;i<=16;i++){const t=a-h+2*h*i/16;pts.push([c.x+c.r*Math.cos(t),c.y+c.r*Math.sin(t),0])}}
  lay.video+=poly(pts,'rgba(157,180,255,.16)','rgba(157,180,255,.6)',.9)+line([[c.x,c.y,0],[c.x,c.y,c.z]],'rgba(157,180,255,.45)',.8,' stroke-dasharray="2 3"');
  const p=P(c.x,c.y,c.z);lay.video+=`<circle cx="${p[0]}" cy="${p[1]}" r="4.2" fill="${COL.video}" stroke="#0E1420" stroke-width="1.5"/>`});
 // Alarmes: detectors with pulses
 S.det.forEach(([x,y,z],i)=>{const p=P(x,y,z);lay.alarme+=`<ellipse class="pulse" style="animation-delay:${(i*.45).toFixed(2)}s" cx="${p[0]}" cy="${p[1]}" rx="${(3*k).toFixed(1)}" ry="${(1.75*k).toFixed(1)}" fill="none" stroke="${COL.alarme}" stroke-width="1.4"/><circle cx="${p[0]}" cy="${p[1]}" r="3.6" fill="${COL.alarme}" stroke="#0E1420" stroke-width="1.2"/>`});
 // Accès: readers at doors and gates
 S.acc.forEach(([x,y,z])=>{const p=P(x,y,z);lay.acces+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${COL.acces}" opacity=".22" class="glow"/><rect x="${+p[0]-3}" y="${+p[1]-5}" width="6" height="10" rx="1.5" fill="${COL.acces}" stroke="#0E1420" stroke-width="1.2"/>`});
 // Réseau: cable paths (flowing), rack, Starlink dish
 S.net.paths.forEach(pp=>{lay.reseau+=line(pp.map(q=>[q[0],q[1],.1]),COL.reseau,1.6,' stroke-dasharray="5 9" class="flow"')+line(pp.map(q=>[q[0],q[1],.1]),COL.reseau,4,' opacity=".18"')});
 {const[x,y]=S.net.rack;const r=P(x,y,0),r2=P(x,y,2.2);lay.reseau+=`<line x1="${r[0]}" y1="${r[1]}" x2="${r2[0]}" y2="${r2[1]}" stroke="${COL.reseau}" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
  const[dx,dy,dz]=S.net.dish;const m0=P(dx,dy,dz),m1=P(dx,dy,dz+1.3);lay.reseau+=`<line x1="${m0[0]}" y1="${m0[1]}" x2="${m1[0]}" y2="${m1[1]}" stroke="${COL.reseau}" stroke-width="1.4"/><ellipse cx="${m1[0]}" cy="${+m1[1]-2}" rx="${(1.1*k).toFixed(1)}" ry="${(.55*k).toFixed(1)}" transform="rotate(-18 ${m1[0]} ${m1[1]})" fill="${COL.reseau}" fill-opacity=".25" stroke="${COL.reseau}" stroke-width="1.4"/>`}
 // labels
 S.labels.forEach(([x,y,z,t])=>{const p=P(x,y,z);lab+=`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" dominant-baseline="middle" font-family="Inter,Arial,sans-serif" font-size="12" font-weight="500" letter-spacing=".02em" fill="rgba(244,240,232,.62)">${L(t)}</text>`});
 return `<defs><filter id="lglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter></defs><g>${g}</g><g>${b}</g>`+ORDER.map(l=>`<g class="L" data-l="${l}">${lay[l]}</g>`).join('')+`<g>${lab}</g>`};

// ---------- component ----------
const roots=[...document.querySelectorAll('.lyr')];
const init=root=>{const band=root.closest('.lyrb'),svg=root.querySelector('.lyr-svg'),btns=[...root.querySelectorAll('.ly')],st=root.querySelector('.lyr-st'),rec=root.querySelector('.lyr-rec ol'),next=root.querySelector('.lyr-next'),go=root.querySelector('.lyr-go');
 let site=(root.querySelector('.lyr-types input:checked')||{}).value||'entrepot',on=new Set(),timer=null,played=false;
 const name=l=>{const b=root.querySelector(`.ly[data-l="${l}"] b`);return b?b.textContent:l};
 const sync=()=>{svg.querySelectorAll('.L').forEach(g=>g.classList.toggle('on',on.has(g.dataset.l)));btns.forEach(b=>b.setAttribute('aria-pressed',String(on.has(b.dataset.l))));
  st.textContent=on.size?L('{0} couche(s) active(s) sur 5',on.size):''};
 const setN=n=>{on=new Set(ORDER.slice(0,n));sync()};
 const recs=()=>{const w=WT[site]||WT.entrepot,QS=window.OTC_QS||[];const idx=w.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);
  rec.innerHTML=idx.map(([v,i])=>`<li><span>${QS[i]?L(QS[i][1]):''}</span><s style="--p:${Math.round(v/25*100)}%" aria-label="${v} / 25"></s></li>`).join('')};
 const render=()=>{svg.innerHTML=draw(site);svg.setAttribute('aria-label',L('Illustration : {0}, couches de protection',L(SITES[site].n)));recs();sync();go.dataset.site=DZ[site]};
 const play=()=>{clearInterval(timer);if(RM.matches){setN(5);return}let n=0;setN(0);timer=setInterval(()=>{n++;setN(n);if(n>=5)clearInterval(timer)},750)};
 root.querySelectorAll('.lyr-types input').forEach(r=>r.addEventListener('change',()=>{site=r.value;root.dataset.site=site;render();if(band.classList.contains('pinned'))sync();else play()}));
 btns.forEach(b=>b.addEventListener('click',()=>{clearInterval(timer);const l=b.dataset.l;on.has(l)?on.delete(l):on.add(l);sync()}));
 next.addEventListener('click',()=>{clearInterval(timer);const n=on.size>=5?1:Math.max(on.size,ORDER.findIndex(l=>!on.has(l)))+1;setN(Math.min(5,n))});
 go.addEventListener('click',()=>{window.OTC_dzWant=go.dataset.site;dispatchEvent(new CustomEvent('otc-dz-site',{detail:go.dataset.site}))});
 addEventListener('otc-lang',()=>{render()});
 render();
 // teaser and touch screens: light the layers one by one when the drawing is well in view
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!played&&!band.classList.contains('pinned')){played=true;play()}},{threshold:.45});io.observe(svg);
 // pinned scroll sequence (Expérience, desktop): each scroll step adds a layer
 if(root.dataset.mode==='pin'&&window.OTC_motion)OTC_motion.add('experience',(view,gsap,ST,mm)=>{mm.add('(min-width:1025px) and (min-height:760px)',()=>{band.classList.add('pinned');clearInterval(timer);setN(0);
  const hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||76;
  ST.create({trigger:root,pin:true,start:()=>'top '+(hh+16),end:'+=220%',scrub:true,onUpdate:s=>{const n=Math.min(5,Math.floor(s.progress*6));if(n!==on.size||[...on].some((l,i)=>ORDER[i]!==l))setN(n)}});
  return()=>{band.classList.remove('pinned');setN(5)}})});
};
roots.forEach(init);
})();

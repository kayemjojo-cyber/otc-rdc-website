// =====================================================================
// EXPÉRIENCE OTC · "Concevez votre installation" (designer) and the site visit.
// Loaded the first time the Expérience tab opens. No external library.
// Coverage values are indicative (label "indicatif"): lens 2.8 mm ≈ 100°, 4 mm ≈ 85°, 6 mm ≈ 55°.
// The plan is kept in localStorage (key otc-plan-v1), inside try/catch.
// =====================================================================
(()=>{
const $=id=>document.getElementById(id),IC=window.OTC_IC,L=(s,...a)=>window.OTC_t?OTC_t(s,...a):s.replace(/\{(\d)\}/g,(x,i)=>a[+i]);
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const NS='http://www.w3.org/2000/svg',KEY='otc-plan-v1';
const nf=(v,d=0)=>v.toLocaleString(window.OTC_lang&&OTC_lang()!=='fr'?'en-US':'fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const store={get(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}},set(v){try{localStorage.setItem(KEY,JSON.stringify(v));return true}catch(e){return false}}};

// ---------- equipment ----------
// w = service world (colour), ph = OTC's own photo for the palette (none yet for dôme, sirène, barrière, onduleur)
const LENS={'2.8':100,'4':85,'6':55};
const T={
 dome:{n:'Caméra dôme',w:'video',cam:1,lens:'2.8',r:20,ic:'circle-dot'},
 bullet:{n:'Caméra bullet',w:'video',cam:1,lens:'4',r:40,ic:'cctv',ph:'assets/images/th-camera-bullet.webp'},
 ptz:{n:'Caméra PTZ',w:'video',cam:1,lens:'6',r:100,ptz:1,ic:'radar',ph:'assets/images/th-ptz-solaire.webp'},
 bio:{n:'Lecteur biométrique',w:'acces',ic:'fingerprint',ph:'assets/images/th-pointeuse-biometrique.webp'},
 alarme:{n:"Centrale d'alarme",w:'alarme',ic:'bell-ring',ph:'assets/images/th-centrale-incendie.webp'},
 sirene:{n:'Sirène',w:'alarme',ic:'siren'},
 barriere:{n:'Barrière motorisée',w:'perim',ic:'construction'},
 starlink:{n:'Starlink',w:'sat',ic:'satellite-dish',ph:'assets/images/th-internet-satellite-1.webp'},
 baie:{n:'Baie réseau',w:'reseau',ic:'server',ph:'assets/images/th-baie-reseau-2.webp'},
 onduleur:{n:'Onduleur',w:'voix',ic:'battery-charging'}
};
const WC={video:['#1D3A8A','#9DB4FF'],acces:['#0D5640','#6FD3A8'],alarme:['#8E1B1B','#FF8F86'],perim:['#8F4A0C','#F0A65A'],sat:['#D6C49C','#D6C49C'],reseau:['#0B525C','#5FD0DC'],voix:['#2D3946','#B7C3D1']};
// diagnostic answer "Non" (question index) → recommended equipment
const DIAG={0:['cloture','barriere'],1:['bullet','ptz'],2:['alarme','sirene'],3:['bio'],4:['starlink','baie'],5:['onduleur']};
const DSITE={maison:'residence',commerce:'commerce',entrepot:'entrepot',banque:'banque',mine:'mine'};

// ---------- built-in plans: architectural top-down drawings, 1 unit = 1 m ----------
// Paper ground, poché walls with real thickness, door swings, glazing, room labels; scale bar and north arrow.
// Typical layouts for each site type, not drawings of real clients' sites.
const INK='#0E1420',INK2='#4D5260',PAPER='#FBF9F4',LAWN='#E3EADB',PAVE='#ECE7DC',ROAD='#DCD5C6',EARTH='#EAE3D2';
const R=(x,y,w,h,f,s='none',sw=0,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${sw}"${x2}/>`;
const TX=(x,y,t,sz=1.2,c=INK2)=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${sz}" font-weight="600" letter-spacing="${(sz*.08).toFixed(3)}" fill="${c}" text-anchor="middle" dominant-baseline="middle">${L(t).toLocaleUpperCase()}</text>`;
const LNE=(x1,y1,x2,y2,w,c=INK,x3='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${x3}/>`;
// building: floor, poché outer walls (evenodd), partitions, windows, doors with swing
const B=(x,y,w,h,t,o={})=>{let s=R(x,y,w,h,'#fff');
 s+=`<path fill-rule="evenodd" fill="${INK}" d="M${x} ${y}h${w}v${h}h${-w}Z M${x+t} ${y+t}v${h-2*t}h${w-2*t}v${-(h-2*t)}Z"/>`;
 (o.p||[]).forEach(([a,b,c,d])=>s+=LNE(a,b,c,d,t*.45));
 // windows on outer walls: [x, y, length, 'h'|'v'] (x,y = start on the wall's outer edge)
 (o.w||[]).forEach(([a,b,l,dir])=>{if(dir==='h'){s+=R(a,b,l,t,'#fff')+LNE(a,b+t*.35,a+l,b+t*.35,t*.12)+LNE(a,b+t*.65,a+l,b+t*.65,t*.12)}else{s+=R(a,b,t,l,'#fff')+LNE(a+t*.35,b,a+t*.35,b+l,t*.12)+LNE(a+t*.65,b,a+t*.65,b+l,t*.12)}});
 // doors: [x, y, width, dir, swing] dir 'h' (wall along x) or 'v'; swing +1/-1 = side the leaf opens to
 (o.d||[]).forEach(([a,b,l,dir,sw=1,th=t])=>{const k=th*.18;if(dir==='h'){s+=R(a,b-th/2-.02,l,th+.04,'#fff')+LNE(a,b,a,b+sw*l,k)+`<path d="M${a+l} ${b}A${l} ${l} 0 0 ${sw>0?1:0} ${a} ${b+sw*l}" fill="none" stroke="${INK}" stroke-width="${k*.6}"/>`}
  else{s+=R(a-th/2-.02,b,th+.04,l,'#fff')+LNE(a,b,a+sw*l,b,k)+`<path d="M${a} ${b+l}A${l} ${l} 0 0 ${sw>0?0:1} ${a+sw*l} ${b}" fill="none" stroke="${INK}" stroke-width="${k*.6}"/>`}});
 // wide openings (roller doors, gates): [x, y, width] on a horizontal wall, drawn dashed
 (o.r||[]).forEach(([a,b,l])=>s+=R(a,b-.05,l,t+.1,'#fff')+LNE(a,b+t/2,a+l,b+t/2,t*.25,INK,` stroke-dasharray="${t*1.2} ${t*.8}"`));
 return s};
const STALLS=(x,y,n,w,d,sw,up=1)=>{let s='';for(let i=0;i<=n;i++)s+=LNE(x+i*w,y,x+i*w,y+up*d,sw,INK2);return s+LNE(x,y,x+n*w,y,sw,INK2)};
const ROADC=(x1,y,x2,sw)=>LNE(x1,y,x2,y,sw,'#fff',` stroke-dasharray="${sw*14} ${sw*10}"`);
const TREE=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#CFDCC4" stroke="#9DB08E" stroke-width="${r*.06}"/><circle cx="${x}" cy="${y}" r="${r*.12}" fill="#9DB08E"/>`;
const SITES={
 banque:{n:'Banque',w:60,h:44,d:()=>R(0,0,60,44,PAVE)+R(0,0,60,2.5,LAWN)+R(0,34,60,10,ROAD)+ROADC(0,39,60,.12)+R(4,30.5,40,3.5,'#E5DFD2')
  +B(6,4,36,26,.45,{p:[[18,4,18,14],[6,14,18,14],[18,14,42,14],[30,4,30,14],[16,14,16,30]],w:[[8,4,6,'h'],[21,4,6,'h'],[33,4,6,'h'],[41.55,17,8,'v'],[6,18,8,'v'],[32,29.55,7,'h']],d:[[25,30-.225,3.2,'h',-1],[12,14,1.8,'h',1,.2],[22,14,1.2,'h',-1,.2],[16,20,1.2,'v',1,.2],[42-.225,8,1.2,'v',-1]]})
  +B(44,4,12,10,.3,{d:[[48,14-.15,1.2,'h',-1]]})+STALLS(44,17,4,2.5,5,.12)+STALLS(44,30,4,2.5,-5,.12)
  +TX(12,9,'Coffre',1.3)+TX(30,9,'Bureaux',1.3)+TX(11,22,'Guichets',1.3)+TX(29,22,'Hall clients',1.3)+TX(50,9,'Local technique',.8)+TX(49,23.5,'Parking',1.1)+TX(30,41.5,'Rue',1.3)},
 commerce:{n:'Commerce',w:50,h:36,d:()=>R(0,0,50,36,PAVE)+R(0,0,50,2,LAWN)+R(0,30,50,6,ROAD)+ROADC(0,33,50,.1)
  +B(4,3,30,17,.35,{p:[[25,3,25,20],[6.5,15,14,15]],w:[[6,19.65,7,'h'],[16,19.65,7,'h'],[4,7,6,'v']],d:[[13.4,20-.175,2.4,'h',-1],[25,9,1.1,'v',1,.16],[34-.175,15,1.6,'v',-1]]})
  +B(36,3,10,9,.3,{d:[[40,12-.15,1.2,'h',-1]]})+STALLS(4,22,10,2.6,5,.1)+STALLS(32,22,6,2.6,5,.1)
  +TX(14.5,9,'Magasin',1.3)+TX(10.4,17,'Caisse',.85)+TX(29.5,11.5,'Réserve',1.05)+TX(41,7.5,'Local technique',.75)+TX(25,28.4,'Parking',1.05)+TX(25,34.4,'Rue',1.05)},
 mine:{n:'Site minier',w:220,h:150,d:()=>R(0,0,220,150,EARTH)+`<path d="M0 120 L220 106 L220 122 L0 136Z" fill="${ROAD}"/>`+`<path d="M0 128 L220 114" stroke="#fff" stroke-width=".3" stroke-dasharray="4 3"/>`
  +B(14,14,40,24,.6,{p:[[34,14,34,38]],w:[[18,14,10,'h'],[38,14,10,'h']],d:[[24,38-.3,2,'h',-1],[44,38-.3,2,'h',-1]]})+B(62,14,30,18,.6,{r:[[66,32-.6,8],[78,32-.6,8]]})
  +B(14,50,60,34,.6,{r:[[24,84-.6,10],[44,84-.6,10]],d:[[74-.3,60,2,'v',-1]]})+B(170,92,12,10,.4,{w:[[172,102-.4,8,'h']],d:[[170.2,96,1.6,'v',1]]})
  +`<ellipse cx="150" cy="50" rx="34" ry="22" fill="#D9CDB2" stroke="${INK2}" stroke-width=".25"/><ellipse cx="150" cy="50" rx="20" ry="12" fill="none" stroke="${INK2}" stroke-width=".15" stroke-dasharray="1.5 1"/>`
  +R(104,30,12,12,'#fff',INK,.6)+LNE(104,30,116,42,.3)+LNE(116,30,104,42,.3)
  +TX(24,26,'Bureaux',2.4)+TX(77,23,'Atelier',2.4)+TX(44,67,'Entrepôt',2.6)+TX(150,50,'Stock de minerai',2.4)+TX(110,46,'Chevalement',1.8)+TX(176,97,'Poste de garde',1)+TX(110,126,"Piste d'accès",2.4)},
 entrepot:{n:'Entrepôt',w:90,h:64,d:()=>R(0,0,90,64,PAVE)+R(0,0,90,3,LAWN)+R(0,52,90,12,ROAD)+ROADC(0,58,90,.15)+R(8,38,52,7,'#E2DCCF')
  +B(8,6,52,32,.45,{r:[[13,38-.45,5],[23,38-.45,5],[33,38-.45,5],[43,38-.45,5]],d:[[60-.225,30,1.4,'v',-1]],w:[[12,6,8,'h'],[28,6,8,'h'],[44,6,8,'h']]})
  +B(62,6,16,12,.3,{p:[[70,6,70,18]],w:[[64,6,4,'h'],[72,6,4,'h'],[77.7,9,5,'v']],d:[[66,18-.15,1.2,'h',-1],[70,13,1,'v',1,.14]]})
  +B(66,40,8,6,.3,{w:[[67,40,6,'h']],d:[[68,46-.15,1.2,'h',-1]]})+STALLS(76,24,5,2.5,5,.12)
  +TX(34,22,'Entrepôt',2.2)+TX(66,12,'Bureaux',.85)+TX(74,12,'Accueil',.85)+TX(70,43.2,'Poste de garde',.55)+TX(34,41.5,'Quai de chargement',1.3)+TX(82,31,'Parking',1.2)+TX(45,61,'Rue',1.4)},
 residence:{n:'Résidence',w:36,h:30,d:()=>R(0,0,36,30,LAWN)+R(0,25,36,5,ROAD)+ROADC(0,27.5,36,.07)+R(25,17,8,8,PAVE)+R(6,16.2,19,2,PAVE)
  +B(5,3,19,13,.3,{p:[[14,3,14,16],[5,10,14,10]],w:[[7,3,4,'h'],[16,3,5,'h'],[5,5,3,'v'],[5,12,2.5,'v'],[23.7,6,4,'v']],d:[[18,16-.15,1.1,'h',-1],[14,7,.9,'v',-1,.14],[9,10,.9,'h',1,.14]]})
  +B(25,9,8,8,.25,{r:[[26,17-.25,6]]})+`<rect x="7" y="19.5" width="9" height="4" rx=".5" fill="#BFD7E6" stroke="${INK2}" stroke-width=".08"/>`+TREE(2.5,20,1.5)+TREE(31,4,1.6)+TREE(19.5,21.5,1.2)
  +TX(9.5,6.6,'Chambre',.75)+TX(9.5,13,'Chambre',.75)+TX(19,9.5,'Séjour',.85)+TX(29,13,'Garage',.8)+TX(11.5,21.5,'Piscine',.7)+TX(18,28.6,'Rue',.85)},
 bureaux:{n:'Bureaux',w:48,h:36,d:()=>R(0,0,48,36,PAVE)+R(0,0,48,2,LAWN)+R(0,28,48,8,ROAD)+ROADC(0,32,48,.1)
  +B(4,4,36,20,.4,{p:[[16,4,16,24],[4,12,16,12],[36,4,36,10],[36,10,40,10]],w:[[6,4,8,'h'],[19,4,6,'h'],[27,4,7,'h'],[18,23.6,6,'h'],[28,23.6,8,'h'],[4,15,6,'v']],d:[[9,24-.2,2,'h',-1],[16,8,1,'v',-1,.18],[16,16,1,'v',1,.18],[37,10,1,'h',1,.18]]})
  +R(42,6,4,4,'#fff',INK,.25)+STALLS(18,25.5,8,2.6,2.4,.1)+TREE(2,26,1.3)+TREE(44,26,1.3)
  +TX(10,8.2,'Réunion',.95)+TX(10,18,'Accueil',.95)+TX(26,14,'Open space',1.3)+TX(38,7,'Serveurs',.55)+TX(44,11.4,'Groupe électrogène',.45)+TX(24,30,'Parking',1)+TX(24,34.3,'Rue',1)}
};
// scale bar (bottom-left) and north arrow (top-right), sized to the plan
const DECO=(w,h)=>{const nice=[1,2,5,10,20,50,100].find(v=>v>=w/7)||100,u=nice/2,sz=Math.max(.5,w/70),x=w*.03,y=h-h*.04;
 let s=R(x-sz*.6,y-sz*2.4,nice+sz*1.2+sz*3.6,sz*3.4,'rgba(251,249,244,.92)','none',0,` rx="${sz*.4}"`);
 s+=R(x,y-sz*.55,u,sz*.55,INK)+R(x+u,y-sz*.55,u,sz*.55,'#fff',INK,sz*.06);
 s+=`<text x="${x}" y="${y-sz*.95}" font-family="Inter,Arial,sans-serif" font-size="${sz*.9}" fill="${INK}">0</text><text x="${x+nice}" y="${y-sz*.95}" font-family="Inter,Arial,sans-serif" font-size="${sz*.9}" fill="${INK}" text-anchor="middle">${nice} m</text>`;
 const nx=w-w*.04,ny=h*.07,r=sz*1.3;
 s+=`<circle cx="${nx}" cy="${ny}" r="${r}" fill="rgba(251,249,244,.92)" stroke="${INK}" stroke-width="${sz*.07}"/><path d="M${nx} ${ny-r*.8}L${nx+r*.38} ${ny+r*.45}L${nx} ${ny+r*.18}L${nx-r*.38} ${ny+r*.45}Z" fill="${INK}"/><text x="${nx}" y="${ny-r*1.3}" font-family="Inter,Arial,sans-serif" font-size="${sz*.95}" font-weight="700" fill="${INK}" text-anchor="middle">N</text>`;
 return s};

// ---------- state ----------
let st={site:'entrepot',bg:null,mpu:1,scaled:false,items:[],fences:[]},sel=null,tool='select',snap=true,hist=[],fut=[],vb=null,seq=1,draft=null,scaleP=null;
const snapshot=()=>JSON.stringify({site:st.site,mpu:st.mpu,scaled:st.scaled,items:st.items,fences:st.fences,bg:st.bg?1:0});
const commit=()=>{hist.push(snapshot());if(hist.length>120)hist.shift();fut=[];ub()};
const restore=s=>{const o=JSON.parse(s);st.site=o.site;st.mpu=o.mpu;st.scaled=o.scaled;st.items=o.items;st.fences=o.fences;sel=null;render();save();ub()};
const undo=()=>{if(!hist.length)return;fut.push(snapshot());restore(hist.pop());say(L('Action annulée'))};
const redo=()=>{if(!fut.length)return;hist.push(snapshot());restore(fut.pop());say(L('Action rétablie'))};
const save=()=>{const ok=store.set(st);if(!ok&&st.bg){store.set({...st,bg:null});note(L("Le plan est mémorisé, mais pas l'image importée (trop lourde pour ce navigateur)."))}};

// ---------- markup ----------
const root=$('dzroot');
const btn=(id,ic,lab,extra='')=>`<button type="button" class="icb" id="${id}" aria-label="${lab}" title="${lab}" ${extra}>${IC[ic]}</button>`;
const pal=Object.entries(T).map(([k,t])=>`<button type="button" class="pi" data-t="${k}" style="--wc:${WC[t.w][0]}"><span class="th">${t.ph?`<img src="${t.ph}" alt="" width="44" height="44" loading="eager" draggable="false">`:IC[t.ic]}</span><span data-split>${t.n}<span class="rb" hidden>Recommandé</span></span></button>`);
root.innerHTML=`<div class="dz-steps" aria-hidden="true"><span class="on" id="ds1">Votre site</span><span id="ds2">Plan et équipements</span><span id="ds3">Récapitulatif</span></div>
<div class="dz-site"><div class="seg" role="radiogroup" aria-label="Type de site" id="dsite">${Object.entries(SITES).map(([k,s])=>`<label><input type="radio" name="dsite" value="${k}"><span>${s.n}</span></label>`).join('')}<label><input type="radio" name="dsite" value="upload"><span>Mon plan</span></label></div>
<label class="upl"><input type="file" id="dup" accept="image/*" aria-label="Importer une photo, un plan ou une capture Google Maps"><span class="btn ol">${IC['image-up']}Importer une photo ou un plan</span></label></div>
<div class="dz">
<div class="pal" id="dpal" aria-label="Équipements"><h3>Glissez sur le plan, ou touchez pour ajouter</h3>${pal.slice(0,3).join('')}<h3>Accès, alarme, périmètre</h3>${pal.slice(3,7).join('')}<button type="button" class="pi tool" id="dfence" aria-pressed="false" style="--wc:#8F4A0C"><span class="th" style="background:#8F4A0C;color:#fff"><img src="assets/images/th-ptz-cloture.webp" alt="" width="44" height="44" loading="eager" draggable="false"></span><span data-split>Clôture électrique<span class="rb" hidden>Recommandé</span></span></button><h3>Réseau et énergie</h3>${pal.slice(7).join('')}</div>
<div class="stagew"><div class="dtb" role="toolbar" aria-label="Outils du plan">
${btn('dundo','undo-2','Annuler')}${btn('dredo','redo-2','Rétablir')}${btn('ddel','trash-2','Supprimer')}<span class="sep"></span>
${btn('dzi','zoom-in','Zoom avant')}<span class="zl" id="dzl">100 %</span>${btn('dzo','zoom-out','Zoom arrière')}${btn('dfit','maximize','Tout afficher')}<span class="sep"></span>
${btn('dsnap','magnet','Aimanter à la grille','aria-pressed="true"')}${btn('dscale','ruler','Définir l\'échelle','aria-pressed="false"')}
<span class="hint" id="dhint">Glissez pour déplacer le plan · molette ou pincement pour zoomer</span></div>
<svg id="dsvg" tabindex="0" role="application" aria-label="Plan de votre site" aria-describedby="dkh"><defs id="ddefs"><clipPath id="dmk" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath></defs><g id="dbg"></g><g id="dgrid"></g><g id="dcov"></g><g id="dfen"></g><g id="dit"></g><g id="dui"></g></svg>
<p class="sr" id="dkh">Touches : flèches pour déplacer l'équipement choisi (Maj pour aller plus loin), R pour le faire pivoter, Suppr pour l'effacer, + et − pour zoomer, Ctrl+Z pour annuler.</p>
<div class="dz-empty" id="dempty" aria-hidden="true">${IC['mouse-pointer-click']}<p>Glissez un équipement sur le plan, ou touchez-le dans la liste pour l'ajouter.</p><small>Ensuite, orientez les caméras et tracez la clôture.</small></div><div class="dpop" id="dpop" hidden></div><p class="sr" aria-live="polite" id="dlive"></p></div>
<aside class="insp" id="dinsp" aria-live="polite"></aside>
</div>
<div class="sumd" id="dsum"></div>`;
const svg=$('dsvg'),gBG=$('dbg'),gGR=$('dgrid'),gCV=$('dcov'),gFN=$('dfen'),gIT=$('dit'),gUI=$('dui');
const say=t=>{$('dlive').textContent=t};
const note=t=>{const p=$('dpop');p.innerHTML=`<span>${t}</span><button type="button" class="btn" id="dpx">OK</button>`;p.hidden=false;$('dpx').onclick=()=>{p.hidden=true}};

// ---------- geometry & view ----------
const dims=()=>st.site==='upload'&&st.bg?{w:st.bg.w,h:st.bg.h}:SITES[st.site==='upload'?'entrepot':st.site];
const m2u=m=>m/st.mpu,u2m=u=>u*st.mpu;
const ppu=()=>svg.clientWidth/vb.w;
const setVB=()=>{svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);$('dzl').textContent=Math.round(100*dims().w/vb.w)+' %'};
const fit=()=>{const d=dims(),W=svg.clientWidth||800,Hh=svg.clientHeight||500,k=Math.max(d.w/W,d.h/Hh)*1.06;vb={w:W*k,h:Hh*k,x:0,y:0};vb.x=(d.w-vb.w)/2;vb.y=(d.h-vb.h)/2;setVB();render()};
const resize=()=>{if(!vb)return fit();const W=svg.clientWidth,Hh=svg.clientHeight;if(!W)return;const cx=vb.x+vb.w/2,cy=vb.y+vb.h/2,k=vb.w/(svg.dataset.w||W);vb.w=W*k;vb.h=Hh*k;vb.x=cx-vb.w/2;vb.y=cy-vb.h/2;svg.dataset.w=W;setVB();render()};
const zoom=(f,cx,cy)=>{const d=dims();const nw=Math.min(d.w*4,Math.max(d.w/12,vb.w/f));const k=nw/vb.w;if(cx==null){cx=vb.x+vb.w/2;cy=vb.y+vb.h/2}vb.x=cx-(cx-vb.x)*k;vb.y=cy-(cy-vb.y)*k;vb.w*=k;vb.h*=k;setVB();render()};
const pt=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}};
const grid=()=>m2u(st.site==='mine'?5:1);
const sn=v=>snap?Math.round(v/grid())*grid():v;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

// ---------- render ----------
const glyph=(k,s)=>IC[T[k].ic].replace('<svg ',`<svg x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" `).replace('stroke="currentColor"','stroke="#fff"').replace('stroke-width="1.5"','stroke-width="2"');
const cone=(it,r)=>{const t=T[it.t],deg=LENS[it.lens||t.lens],a=it.a*Math.PI/180,h=deg*Math.PI/360,R1=m2u(it.r||t.r);const p1=[it.x+R1*Math.cos(a-h),it.y+R1*Math.sin(a-h)],p2=[it.x+R1*Math.cos(a+h),it.y+R1*Math.sin(a+h)];
 const c=WC[t.w][1];let s=`<path d="M${it.x} ${it.y}L${p1[0]} ${p1[1]}A${R1} ${R1} 0 0 1 ${p2[0]} ${p2[1]}Z" fill="${c}" fill-opacity=".26" stroke="${WC[t.w][0]}" stroke-opacity=".55" stroke-width="${1.2/r}"/>`;
 if(t.ptz)s=`<circle cx="${it.x}" cy="${it.y}" r="${R1}" fill="none" stroke="${WC[t.w][0]}" stroke-opacity=".45" stroke-width="${1.2/r}" stroke-dasharray="${6/r} ${5/r}"/>`+s;return s};
const fenceSVG=(f,r,i)=>{const P=f.pts;if(P.length<2)return '';const d='M'+P.map(p=>p.join(' ')).join('L')+(f.closed?'Z':'');
 let ticks='';const all=f.closed?[...P,P[0]]:P;for(let k=1;k<all.length;k++){const a=all[k-1],b=all[k],len=dist(a,b),n=Math.floor(len*r/18);for(let j=1;j<=n;j++){const t=j/(n+1),x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,nx=-(b[1]-a[1])/len*4/r,ny=(b[0]-a[0])/len*4/r;ticks+=`M${x-nx} ${y-ny}L${x+nx} ${y+ny}`}}
 const on=sel==='f'+i;
 return `<g class="fz" data-f="${i}" tabindex="0" role="button" aria-label="${L('Clôture électrique')}, ${nf(fLen(f))} m"><path d="${d}" fill="none" stroke="transparent" stroke-width="${14/r}"/><path d="${d}" fill="none" stroke="#8F4A0C" stroke-width="${(on?4:2.5)/r}" stroke-linejoin="round"/><path d="${ticks}" stroke="#8F4A0C" stroke-width="${1.5/r}"/></g>`};
const fLen=f=>{let s=0;const P=f.closed?[...f.pts,f.pts[0]]:f.pts;for(let k=1;k<P.length;k++)s+=dist(P[k-1],P[k]);return u2m(s)};
const render=()=>{if(!vb)return;const r=ppu(),d=dims();const ae=document.activeElement,fk=ae&&svg.contains(ae)&&ae!==svg?(ae.dataset.id?'[data-id="'+ae.dataset.id+'"]':ae.dataset.f!=null?'[data-f="'+ae.dataset.f+'"]':null):null;
 if(st.site==='upload'&&st.bg)gBG.innerHTML=`<image href="${st.bg.url}" x="0" y="0" width="${st.bg.w}" height="${st.bg.h}" preserveAspectRatio="none"/>`;
 else{const S0=SITES[st.site==='upload'?'entrepot':st.site];gBG.innerHTML=S0.d()+DECO(S0.w,S0.h)}
 // light grid, 1 m (5 m on the mine), only when it is not too dense
 const g=grid();let gl='',gm='';if(g*r>=6){for(let x=0;x<=d.w+.001;x+=g)gl+=`M${x} 0V${d.h}`;for(let y=0;y<=d.h+.001;y+=g)gl+=`M0 ${y}H${d.w}`}
 for(let x=0;x<=d.w+.001;x+=g*5)gm+=`M${x} 0V${d.h}`;for(let y=0;y<=d.h+.001;y+=g*5)gm+=`M0 ${y}H${d.w}`;
 gGR.innerHTML=(gl?`<path d="${gl}" stroke="#1D3A8A" stroke-opacity="${snap?.07:.045}" stroke-width="${1/r}"/>`:'')+`<path d="${gm}" stroke="#1D3A8A" stroke-opacity="${snap?.13:.08}" stroke-width="${1/r}"/>`;
 gCV.innerHTML=st.items.filter(it=>T[it.t].cam).map(it=>cone(it,r)).join('');
 gFN.innerHTML=st.fences.map((f,i)=>fenceSVG(f,r,i)).join('');
 const rad=19/r;
 gIT.innerHTML=st.items.map(it=>{const t=T[it.t],on=sel===it.id,c=WC[t.w][0];
  const lab=`${L(t.n)}${t.cam?`, ${(it.lens||t.lens).replace('.',',')} mm, ${Math.round(((it.a%360)+360)%360)}°`:''}`;
  const inner=t.ph?`<circle r="${rad-2.5/r}" fill="#fff"/><image href="${t.ph}" x="${-(rad-2.5/r)}" y="${-(rad-2.5/r)}" width="${2*(rad-2.5/r)}" height="${2*(rad-2.5/r)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#dmk)" style="pointer-events:none"/>`:`<g style="pointer-events:none">${glyph(it.t,rad*1.1).replace('stroke="#fff"',t.w==='sat'?'stroke="#0E1420"':'stroke="#fff"')}</g>`;
  return `<g class="it${on?' sel':''}" data-id="${it.id}" tabindex="0" role="button" aria-label="${lab}" aria-pressed="${on}" transform="translate(${it.x} ${it.y})"><circle r="${rad+1.5/r}" fill="#0E1420" fill-opacity=".18" cy="${1.5/r}"/><circle class="mk" r="${rad}" fill="${c}" stroke="#fff" stroke-width="${2/r}"/>${inner}${on?`<circle r="${rad+5/r}" fill="none" stroke="#0E1420" stroke-width="${2/r}"/>`:''}</g>`}).join('');
 // rotation handle for the selected camera
 const s=st.items.find(i=>i.id===sel);gUI.innerHTML='';
 if(s&&T[s.t].cam){const a=s.a*Math.PI/180,L1=Math.min(m2u(s.r||T[s.t].r)*.6,90/r)+rad,hx=s.x+L1*Math.cos(a),hy=s.y+L1*Math.sin(a);
  gUI.innerHTML=`<line x1="${s.x}" y1="${s.y}" x2="${hx}" y2="${hy}" stroke="#0E1420" stroke-width="${1.5/r}" stroke-dasharray="${4/r} ${3/r}"/><g id="drot" data-rot="1" transform="translate(${hx} ${hy})" style="cursor:grab"><circle r="${13/r}" fill="#fff" stroke="#0E1420" stroke-width="${2/r}"/>${IC['rotate-cw'].replace('<svg ',`<svg x="${-9/r}" y="${-9/r}" width="${18/r}" height="${18/r}" `).replace('stroke-width="1.5"','stroke-width="2"')}</g>`}
 if(draft&&draft.pts.length){const P=draft.pts;gUI.innerHTML+=`<path d="M${P.map(p=>p.join(' ')).join('L')}${draft.hover?'L'+draft.hover.join(' '):''}" fill="none" stroke="#8F4A0C" stroke-width="${2.5/r}" stroke-dasharray="${6/r} ${4/r}"/>`+P.map((p,k)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${(k?4:7)/r}" fill="${k?'#8F4A0C':'#fff'}" stroke="#8F4A0C" stroke-width="${2/r}"/>`).join('')}
 if(scaleP&&scaleP.length){const a=scaleP[0],b=scaleP[1]||scaleP.hover;if(b)gUI.innerHTML+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#1D3A8A" stroke-width="${2.5/r}"/>`;gUI.innerHTML+=scaleP.slice(0,2).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${5/r}" fill="#1D3A8A"/>`).join('')}
 if(fk){const g=svg.querySelector(fk);g&&g.focus({preventScroll:true})}
 $('dempty').classList.toggle('off',st.items.length+st.fences.length>0||tool!=='select');
 insp();summary()};

// ---------- inspector ----------
const insp=()=>{const box=$('dinsp');const it=st.items.find(i=>i.id===sel);
 if(sel&&sel[0]==='f'){const f=st.fences[+sel.slice(1)];box.innerHTML=`<h3>${L('Clôture électrique')}</h3><div class="row2"><span>${L('Longueur')}</span><b>${nf(fLen(f))} m</b></div><p class="ind">${st.scaled||st.site!=='upload'?L('Longueur calculée sur l\'échelle du plan.'):L('Échelle estimée : définissez-la avec la règle pour une longueur exacte.')}</p><div class="acts"><button type="button" class="btn ol" id="dix">${IC['trash-2']}${L('Supprimer')}</button></div>`;$('dix').onclick=del;return}
 if(!it){box.innerHTML=`<h3>${L('Équipement')}</h3><p class="none">${L('Touchez un équipement sur le plan pour l\'orienter, changer d\'objectif ou le supprimer.')}</p><p class="ind">${L('Valeurs indicatives : angle et portée dépendent du modèle exact.')}</p>`;return}
 const t=T[it.t];let h=`<h3>${L(t.n)}</h3>`;
 if(t.cam){const lens=it.lens||t.lens,R1=it.r||t.r;
  h+=`<span class="lb">${L('Objectif')}</span><div class="lens" role="group" aria-label="${L('Objectif')}">${Object.entries(LENS).map(([k,v])=>`<button type="button" data-l="${k}" aria-pressed="${k===lens}">${k.replace('.',',')} mm · ${v}°</button>`).join('')}</div>
  <label class="lb" for="drg">${L('Portée')} : <b>${R1} m</b></label><input type="range" id="drg" min="5" max="150" step="5" value="${R1}">
  <label class="lb" for="dang">${L('Orientation')} : <b>${Math.round(((it.a%360)+360)%360)}°</b></label><input type="range" id="dang" min="0" max="355" step="5" value="${Math.round(((it.a%360)+360)%360)}">
  <p class="ind">${L('Valeurs indicatives : angle et portée dépendent du modèle exact.')}</p>`}
 h+=`<div class="acts"><button type="button" class="btn ol" id="dix">${IC['trash-2']}${L('Supprimer')}</button></div>`;box.innerHTML=h;
 $('dix').onclick=del;
 box.querySelectorAll('.lens button').forEach(b=>b.onclick=()=>{commit();it.lens=b.dataset.l;render();save()});
 const rg=$('drg');if(rg){rg.onpointerdown=rg.onkeydown=()=>{if(!rg.dataset.c){commit();rg.dataset.c=1}};rg.oninput=()=>{it.r=+rg.value;render();save();$('drg')&&$('drg').focus()}}
 const an=$('dang');if(an){an.onpointerdown=an.onkeydown=()=>{if(!an.dataset.c){commit();an.dataset.c=1}};an.oninput=()=>{it.a=+an.value;render();save();$('dang')&&$('dang').focus()}}};

// ---------- summary ----------
const COUNT_ORDER=['dome','bullet','ptz','bio','alarme','sirene','barriere','starlink','baie','onduleur'];
let lastSum='';
const summary=()=>{const cams=st.items.filter(i=>T[i.t].cam);const n=cams.length;
 const fl=st.fences.reduce((a,f)=>a+fLen(f),0);
 const rows=[];COUNT_ORDER.forEach(k=>{const its=st.items.filter(i=>i.t===k);if(!its.length)return;
  if(T[k].cam){const by={};its.forEach(i=>{const l=i.lens||T[k].lens;by[l]=(by[l]||0)+1});rows.push([L(T[k].n),Object.entries(by).map(([l,c])=>`${c} × ${l.replace('.',',')} mm`).join(' · '),its.length])}
  else rows.push([L(T[k].n),'',its.length])});
 if(fl>0)rows.push([L('Clôture électrique'),st.scaled||st.site!=='upload'?'':L('échelle estimée'),nf(fl)+' m']);
 const ch=n?[4,8,16,32,64,128].find(c=>c>=n)||Math.ceil(n/64)*64:0;
 const S=window.OTC_tb?OTC_tb(Math.max(n,1),4,'h265',24,30):{tb:0};const tb=n?S.tb*1.1:0;
 $('ds2').classList.toggle('on',st.items.length+st.fences.length>0);$('ds3').classList.toggle('on',st.items.length+st.fences.length>0);
 const key=JSON.stringify([rows,ch,tb,window.OTC_lang&&OTC_lang()]);if(key===lastSum)return;lastSum=key;
 const box=$('dsum');
 if(!rows.length){box.innerHTML=`<h3>${L('Récapitulatif')}</h3><p class="ind">${L('Ajoutez des équipements sur le plan : la liste, l\'enregistreur et le stockage se calculent ici.')}</p>`;return}
 box.innerHTML=`<h3>${L('Récapitulatif')}</h3><div class="eql"><table><tbody>${rows.map(([a,e,c])=>`<tr><td data-split>${a}${e?` <span class="e" data-noi18n>· ${e}</span>`:''}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>
 <div class="kp"><div data-split><span>${L('Enregistreur (NVR)')}</span><b>${n?L('{0} voies',ch):'—'}</b><small>${L(n===1?'{0} caméra':'{0} caméras',n)}</small></div><div data-split><span>${L('Stockage 30 jours')}</span><b>${n?nf(tb,1)+' '+L('To'):'—'}</b><small>${L('4 MP, H.265, 24 h/24, marge 10 %')}</small></div>
 <div data-split><span>${L('Clôture électrique')}</span><b>${fl?nf(fl)+' m':'—'}</b><small>${fl&&!(st.scaled||st.site!=='upload')?L('échelle estimée'):L('périmètre tracé')}</small></div><div data-split><span>${L('Calculateur')}</span><b style="font:600 16px/1.3 var(--sans)"><a class="tl" href="#calculateur" id="dcalc">${L('Ajuster le stockage')}</a></b><small>${L('résolution, durée, compression')}</small></div></div>
 <div class="acts"><a class="btn red" id="dwa" target="_blank" rel="noopener" href="#">${IC['message-circle']}${L('Envoyer mon plan sur WhatsApp')}</a><button type="button" class="btn" id="dpng">${IC.download}${L('Télécharger le plan')}</button></div>
 <p class="ind">${L('Estimation indicative, sans prix : un expert OTC vérifie le plan sur place et chiffre votre installation.')}</p>`;
 const msg=[L('Bonjour OTC, voici mon plan d\'installation (outil « Concevez votre installation »).'),L('Type de site : {0}',st.site==='upload'?L('plan importé'):L(SITES[st.site].n)),...rows.map(([a,e,c])=>`- ${a} : ${c}${e?' ('+e+')':''}`),n?L('Enregistreur : NVR {0} voies',ch):'',n?L('Stockage estimé : {0} To (30 jours)',nf(tb,1)):'',L('Je souhaite un devis.')].filter(Boolean).join('\n');
 $('dwa').href='https://wa.me/243992162000?text='+encodeURIComponent(msg);
 $('dcalc').onclick=()=>{const c=$('c-n');if(c&&n){c.value=n;c.dispatchEvent(new Event('input',{bubbles:true}))}};
 $('dpng').onclick=png};

// ---------- actions ----------
const add=(k,x,y)=>{commit();const d=dims();if(x==null){x=vb.x+vb.w/2;y=vb.y+vb.h/2}x=Math.max(0,Math.min(d.w,sn(x)));y=Math.max(0,Math.min(d.h,sn(y)));
 const it={id:'i'+(seq++),t:k,x,y,a:-90};if(T[k].cam){it.lens=T[k].lens;it.r=T[k].r}
 st.items.push(it);sel=it.id;render();save();say(L('{0} ajouté',L(T[k].n)));
 requestAnimationFrame(()=>{const g=gIT.querySelector(`[data-id="${it.id}"]`);g&&g.focus({preventScroll:true})})};
const del=()=>{if(!sel)return;commit();if(sel[0]==='f')st.fences.splice(+sel.slice(1),1);else st.items=st.items.filter(i=>i.id!==sel);sel=null;render();save();say(L('Élément supprimé'));svg.focus({preventScroll:true})};
const ub=()=>{$('dundo').disabled=!hist.length;$('dredo').disabled=!fut.length};
const setTool=t=>{tool=t;$('dfence').setAttribute('aria-pressed',String(t==='fence'));$('dscale').setAttribute('aria-pressed',String(t==='scale'));svg.classList.toggle('draw',t!=='select');
 $('dhint').textContent=t==='fence'?L('Touchez pour poser les points de la clôture · touchez le premier point pour fermer'):t==='scale'?L('Touchez deux points dont vous connaissez la distance'):L('Glissez pour déplacer le plan · molette ou pincement pour zoomer');
 if(t!=='fence'&&draft){finishFence(false)}if(t!=='scale'){scaleP=null;$('dpop').hidden=true}render()};
const finishFence=(close)=>{if(draft&&draft.pts.length>=2){commit();st.fences.push({pts:draft.pts,closed:!!close&&draft.pts.length>=3});sel='f'+(st.fences.length-1);say(L('Clôture tracée : {0} m',nf(fLen(st.fences[st.fences.length-1]))))}draft=null;if(tool==='fence'){tool='select';setTool('select')}render();save()};
const askScale=()=>{const p=$('dpop'),a=scaleP[0],b=scaleP[1],u=dist(a,b);
 p.innerHTML=`<label for="dsm">${L('Distance réelle entre les deux points')}</label><input id="dsm" type="number" min="0.5" step="0.5" inputmode="decimal" value="${Math.round(u2m(u))||10}"><span>m</span><button type="button" class="btn" id="dsok">${L('Valider')}</button><button type="button" class="btn ol" id="dsno">${L('Annuler')}</button>`;p.hidden=false;
 $('dsm').focus();$('dsm').select();
 const ok=()=>{const m=parseFloat(String($('dsm').value).replace(',','.'));if(!(m>0))return;commit();const k=m/u;
  // rescale what is drawn in metres (camera ranges stay in metres); items keep their place on the image
  st.mpu=k;st.scaled=true;p.hidden=true;scaleP=null;setTool('select');save();say(L('Échelle définie'))};
 $('dsok').onclick=ok;$('dsm').onkeydown=e=>{if(e.key==='Enter')ok();if(e.key==='Escape'){p.hidden=true;scaleP=null;setTool('select')}};$('dsno').onclick=()=>{p.hidden=true;scaleP=null;setTool('select')}};

// ---------- pointer: select, move, rotate, pan, pinch, draw ----------
const P=new Map();let drag=null,pinch=null;
svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(P.size===2){const[a,b]=[...P.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),vb:{...vb}};drag=null;return}
 const w=pt(e),g=e.target.closest('[data-id],[data-rot],[data-f]');
 if(tool==='fence'){const p=[sn(w.x),sn(w.y)];if(!draft)draft={pts:[]};if(draft.pts.length>=3&&dist(p,draft.pts[0])*ppu()<16){finishFence(true);return}draft.pts.push(p);render();return}
 if(tool==='scale'){if(!scaleP)scaleP=[];scaleP.push([w.x,w.y]);if(scaleP.length===2){render();askScale()}else render();return}
 if(g&&g.dataset.rot){const s=st.items.find(i=>i.id===sel);drag={k:'rot',it:s,c:false};return}
 if(g&&g.dataset.id){sel=g.dataset.id;const it=st.items.find(i=>i.id===sel);drag={k:'move',it,dx:w.x-it.x,dy:w.y-it.y,c:false,x0:e.clientX,y0:e.clientY};render();return}
 if(g&&g.dataset.f!=null){sel='f'+g.dataset.f;render();drag={k:'pan',x:e.clientX,y:e.clientY,vb:{...vb}};return}
 if(sel){sel=null;render()}drag={k:'pan',x:e.clientX,y:e.clientY,vb:{...vb}};svg.classList.add('pan')});
svg.addEventListener('pointermove',e=>{if(P.has(e.pointerId))P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y);const k=pinch.d/d;const r=svg.getBoundingClientRect(),mx=((a.x+b.x)/2-r.left)/r.width,my=((a.y+b.y)/2-r.top)/r.height;
  const nw=Math.min(dims().w*4,Math.max(dims().w/12,pinch.vb.w*k)),kk=nw/pinch.vb.w;vb={x:pinch.vb.x+pinch.vb.w*mx*(1-kk),y:pinch.vb.y+pinch.vb.h*my*(1-kk),w:pinch.vb.w*kk,h:pinch.vb.h*kk};setVB();render();return}
 if(tool==='fence'&&draft){const w=pt(e);draft.hover=[sn(w.x),sn(w.y)];render();return}
 if(tool==='scale'&&scaleP&&scaleP.length===1){const w=pt(e);scaleP.hover=[w.x,w.y];render();return}
 if(!drag)return;const w=pt(e);
 if(drag.k==='move'){if(!drag.c){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<3)return;commit();drag.c=true}const d=dims();drag.it.x=Math.max(0,Math.min(d.w,sn(w.x-drag.dx)));drag.it.y=Math.max(0,Math.min(d.h,sn(w.y-drag.dy)));render()}
 else if(drag.k==='rot'){if(!drag.c){commit();drag.c=true}let a=Math.atan2(w.y-drag.it.y,w.x-drag.it.x)*180/Math.PI;if(snap)a=Math.round(a/15)*15;drag.it.a=a;render()}
 else if(drag.k==='pan'){const k=drag.vb.w/svg.clientWidth;vb.x=drag.vb.x-(e.clientX-drag.x)*k;vb.y=drag.vb.y-(e.clientY-drag.y)*k;setVB();}});
const up=e=>{P.delete(e.pointerId);if(P.size<2)pinch=null;if(drag&&(drag.k==='move'||drag.k==='rot')&&drag.c)save();if(drag&&drag.k==='pan')render();drag=null;svg.classList.remove('pan')};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
svg.addEventListener('dblclick',e=>{if(tool==='fence'&&draft){e.preventDefault();draft.pts.pop();finishFence(false)}});
svg.addEventListener('wheel',e=>{e.preventDefault();const w=pt(e);zoom(e.deltaY<0?1.15:1/1.15,w.x,w.y)},{passive:false});

// ---------- keyboard ----------
svg.addEventListener('keydown',e=>{const it=st.items.find(i=>i.id===sel);const k=e.key,big=e.shiftKey?5:.5;
 if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return}
 if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='y'){e.preventDefault();redo();return}
 if(k==='Escape'){if(draft){draft=null;setTool('select')}else if(tool!=='select')setTool('select');else{sel=null;render();svg.focus()}return}
 if(k==='Enter'&&tool==='fence'&&draft){finishFence(false);return}
 if(k==='+'||k==='='){zoom(1.2);e.preventDefault();return}if(k==='-'){zoom(1/1.2);e.preventDefault();return}
 if((k==='Delete'||k==='Backspace')&&sel){e.preventDefault();del();return}
 const DIR={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
 if(DIR){e.preventDefault();if(it){commit();const d=dims();it.x=Math.max(0,Math.min(d.w,it.x+DIR[0]*m2u(big)));it.y=Math.max(0,Math.min(d.h,it.y+DIR[1]*m2u(big)));render();save();focusSel()}else{vb.x+=DIR[0]*vb.w*.08;vb.y+=DIR[1]*vb.h*.08;setVB();render()}return}
 if((k==='r'||k==='R')&&it&&T[it.t].cam){e.preventDefault();commit();it.a+=e.shiftKey?-15:15;render();save();focusSel();say(L('Orientation {0}°',Math.round(((it.a%360)+360)%360)))}});
svg.addEventListener('focusin',e=>{const g=e.target.closest&&e.target.closest('[data-id],[data-f]');if(g){const s=g.dataset.id||('f'+g.dataset.f);if(sel!==s){sel=s;render();focusSel()}}});
const focusSel=()=>requestAnimationFrame(()=>{const g=sel&&(sel[0]==='f'?gFN.querySelector(`[data-f="${sel.slice(1)}"]`):gIT.querySelector(`[data-id="${sel}"]`));g&&g.focus({preventScroll:true})});
// keyboard focus on an item that was re-rendered: re-attach focus by Enter on the svg itself
svg.addEventListener('keyup',e=>{if(e.key==='Tab'){const g=document.activeElement;if(g===svg&&st.items.length&&!sel){}}});

// ---------- palette: drag onto the plan (mouse and touch), or tap / Enter to add in the middle ----------
const pinfo=$('dpal');pinfo.addEventListener('dragstart',e=>e.preventDefault());
pinfo.addEventListener('pointerdown',e=>{const b=e.target.closest('.pi[data-t]');if(!b)return;const k=b.dataset.t;let ghost=null;const x0=e.clientX,y0=e.clientY;
 const mv=ev=>{if(!ghost&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>6){ghost=document.createElement('div');ghost.style.cssText=`position:fixed;z-index:60;width:36px;height:36px;border-radius:50%;background:${WC[T[k].w][0]};border:2px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,.35);pointer-events:none;display:grid;place-items:center;color:#fff`;ghost.innerHTML=IC[T[k].ic];document.body.appendChild(ghost)}
  if(ghost){ghost.style.left=ev.clientX-18+'px';ghost.style.top=ev.clientY-18+'px'}};
 const end=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);
  if(ghost){ghost.remove();const r=svg.getBoundingClientRect();if(ev.type==='pointerup'&&ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom){const w=pt(ev);add(k,w.x,w.y)}b.dataset.dragged=1;setTimeout(()=>delete b.dataset.dragged,50)}};
 addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end)});
pinfo.addEventListener('click',e=>{const b=e.target.closest('.pi[data-t]');if(!b||b.dataset.dragged)return;if(tool!=='select')setTool('select');add(b.dataset.t)});
$('dfence').addEventListener('click',()=>{if(tool==='fence'){if(draft&&draft.pts.length>=2)finishFence(false);else setTool('select')}else{sel=null;setTool('fence');svg.focus({preventScroll:true})}});
$('dscale').addEventListener('click',()=>{setTool(tool==='scale'?'select':'scale');scaleP=null;render()});
$('dsnap').addEventListener('click',()=>{snap=!snap;$('dsnap').setAttribute('aria-pressed',String(snap));render()});
$('dundo').onclick=undo;$('dredo').onclick=redo;$('ddel').onclick=del;
$('dzi').onclick=()=>zoom(1.25);$('dzo').onclick=()=>zoom(1/1.25);$('dfit').onclick=fit;

// ---------- site choice and upload ----------
const setSite=(k,user)=>{if(k==='upload'&&!st.bg){$('dup').click();syncSite();return}if(user&&k!==st.site){commit();if(st.items.length||st.fences.length){st.items=[];st.fences=[]}}
 st.site=k;if(k!=='upload'){st.mpu=1;st.scaled=true}sel=null;syncSite();vb=null;fit();save()};
const syncSite=()=>document.querySelectorAll('[name=dsite]').forEach(r=>r.checked=r.value===st.site);
$('dsite').addEventListener('change',e=>setSite(e.target.value,true));
$('dup').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(!/^image\//.test(f.type)){note(L('Choisissez une image (photo, plan ou capture d\'écran).'));return}
 const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{
  // kept as JPEG at most 2000 px wide; a smaller image is kept at its own size (never enlarged)
  const k=Math.min(1,2000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  commit();st.bg={url:c.toDataURL('image/jpeg',.85),w:c.width,h:c.height};st.site='upload';st.items=[];st.fences=[];st.mpu=100/c.width;st.scaled=false;sel=null;syncSite();vb=null;fit();save();
  note(L('Image importée. Définissez l\'échelle avec la règle : touchez deux points dont vous connaissez la distance.'));};im.src=rd.result};rd.readAsDataURL(f);e.target.value=''});

// ---------- diagnostic → recommended equipment ----------
const applyDiag=(force)=>{const d=window.OTC_diag;if(!d)return;const rec=new Set();(d.miss||[]).forEach(i=>(DIAG[i]||[]).forEach(k=>rec.add(k)));
 document.querySelectorAll('#dpal .pi').forEach(b=>{const k=b.dataset.t||'cloture',on=rec.has(k);b.classList.toggle('reco',on);b.querySelector('.rb').hidden=!on});
 if(force&&!st.items.length&&!st.fences.length&&DSITE[d.type]&&st.site!==DSITE[d.type]){st.site=DSITE[d.type];syncSite();vb=null;fit();save()}};
addEventListener('otc-diag',()=>applyDiag(false));
// "Concevoir mon installation" in the layered overview: open the designer on that site type.
// A plan already drawn is replaced, and one Ctrl+Z (Annuler) brings it back.
const want=k=>{if(!k||!SITES[k])return;window.OTC_dzWant=null;if(st.site===k)return;const had=st.items.length+st.fences.length>0;setSite(k,true);if(had)note(L('Nouveau plan : {0}. Le plan précédent revient avec Annuler.',L(SITES[k].n)))};
addEventListener('otc-dz-site',e=>want(e.detail));
document.addEventListener('click',e=>{if(e.target.closest('#sgo'))applyDiag(true)});

// ---------- PNG export with the OTC logo ----------
const png=async()=>{const d=dims(),S=1600/d.w,W=1600,Hh=Math.round(d.h*S),side=480,pad=48,top=120;
 const c=document.createElement('canvas');c.width=W+side+pad*3;c.height=Math.max(Hh+top+pad,760);const x=c.getContext('2d');x.fillStyle='#F4F0E8';x.fillRect(0,0,c.width,c.height);
 const keep=vb,ks=sel;sel=null;vb={x:0,y:0,w:d.w,h:d.h};
 const cl=svg.cloneNode(false);cl.setAttribute('xmlns',NS);cl.setAttribute('viewBox',`0 0 ${d.w} ${d.h}`);cl.setAttribute('width',W);cl.setAttribute('height',Hh);
 // re-render at export scale so marker sizes match the PNG
 const ow=svg.clientWidth;Object.defineProperty(svg,'clientWidth',{value:W,configurable:true});render();
 cl.appendChild($('ddefs').cloneNode(true));[gBG,gGR,gCV,gFN,gIT].forEach(g=>cl.appendChild(g.cloneNode(true)));delete svg.clientWidth;vb=keep;sel=ks;render();
 // images inside an SVG drawn on a canvas must be inline: product photos become data URLs
 const cache={};await Promise.all([...cl.querySelectorAll('image')].map(async im=>{const h=im.getAttribute('href');if(!h||h.startsWith('data:'))return;
  try{cache[h]=cache[h]||await fetch(h).then(r=>r.blob()).then(b=>new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b)}));im.setAttribute('href',cache[h])}catch(e){im.remove()}}));
 const blob=new Blob([new XMLSerializer().serializeToString(cl)],{type:'image/svg+xml'}),u=URL.createObjectURL(blob);
 const ld=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
 try{const [pl,lg]=await Promise.all([ld(u),ld('assets/images/logo-h.webp')]);
  x.save();x.beginPath();x.roundRect?x.roundRect(pad,top,W,Hh,20):x.rect(pad,top,W,Hh);x.clip();x.drawImage(pl,pad,top,W,Hh);x.restore();
  x.drawImage(lg,pad,32,Math.round(56*lg.width/lg.height),56);
  x.fillStyle='#0E1420';x.font='400 44px "Instrument Serif", Georgia, serif';x.fillText(L('Plan d\'installation'),pad+260,72);
  x.font='500 18px Inter, Arial, sans-serif';x.fillStyle='#4D5260';x.fillText(new Date().toLocaleDateString('fr-FR')+' · '+(st.site==='upload'?L('plan importé'):L(SITES[st.site].n))+' · otc-rdc.com · +243 99 216 2000',pad+262,100);
  const sx=W+pad*2;let y=top+10;x.fillStyle='#0E1420';x.font='600 22px Inter, Arial, sans-serif';x.fillText(L('Récapitulatif'),sx,y+12);y+=48;x.font='400 18px Inter, Arial, sans-serif';
  $('dsum').querySelectorAll('.eql tr').forEach(tr=>{const td=tr.querySelectorAll('td');x.fillStyle='#0E1420';x.fillText(td[0].textContent.slice(0,40),sx,y);x.textAlign='right';x.fillText(td[1].textContent,sx+side,y);x.textAlign='left';y+=34;x.fillStyle='rgba(14,20,32,.14)';x.fillRect(sx,y-22,side,1)});
  y+=20;$('dsum').querySelectorAll('.kp>div').forEach((k,i)=>{if(i>2)return;x.fillStyle='#4D5260';x.font='500 16px Inter, Arial, sans-serif';x.fillText(k.querySelector('span').textContent,sx,y);x.fillStyle='#0E1420';x.font='600 24px Inter, Arial, sans-serif';x.fillText(k.querySelector('b').textContent,sx,y+30);y+=70});
  x.fillStyle='#4D5260';x.font='400 14px Inter, Arial, sans-serif';const t=L('Valeurs indicatives : angle et portée dépendent du modèle exact.');x.fillText(t,sx,c.height-pad);
  c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='otc-plan.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)},'image/png');say(L('Plan téléchargé'))}
 catch(err){note(L('Le téléchargement a échoué. Essayez un autre navigateur.'))}finally{URL.revokeObjectURL(u)}};

// ---------- start ----------
const saved=store.get();
if(saved&&saved.items){st={...st,...saved};seq=1+Math.max(0,...st.items.map(i=>+String(i.id).slice(1)||0));if(st.site==='upload'&&!st.bg)st.site='entrepot'}
syncSite();ub();
const ro=new ResizeObserver(()=>{if(!svg.clientWidth)return;if(!vb)fit();else resize()});ro.observe(svg);
applyDiag(false);
if(window.OTC_dzWant)want(window.OTC_dzWant);
addEventListener('otc-lang',()=>{lastSum='';render()});

// =====================================================================
// Visite du site: 5 stops. A stop is full-bleed when its photo covers the stage (100% wide, ~70vh)
// without upscaling; otherwise the photo is framed on paper at most at its native size.
// Photos load as soon as the Expérience view opens (never left as empty boxes). Pins stay inside the frame.
// =====================================================================
const VST=[...document.querySelectorAll('#visite .vst')];
VST.forEach(v=>{const im=v.querySelector('img');if(im&&im.dataset.src){im.addEventListener('load',()=>{im.classList.add('ld');layoutV()},{once:true});im.src=im.dataset.src;im.removeAttribute('data-src');if(im.complete&&im.naturalWidth)im.classList.add('ld')}});
const layoutV=()=>{const vw=document.documentElement.clientWidth,sh=Math.round(Math.min(760,Math.max(360,innerHeight*.7)));
 VST.forEach(v=>{const iw=+v.dataset.iw,ih=+v.dataset.ih,fr=v.querySelector('.vframe'),im=fr.querySelector('img'),pins=[...fr.querySelectorAll('.pin')];
  const cover=Math.max(vw/iw,sh/ih);const fb=cover<=1;v.classList.toggle('fb',fb);v.classList.toggle('fr',!fb);
  let W,Hh,s,ox=0,oy=0;
  if(fb){W=vw;Hh=sh;s=cover;v.style.setProperty('--sh',sh+'px');
   // keep the pins in view: centre the crop on them
   const px=pins.map(p=>parseFloat(p.dataset.x)/100*iw*s),py=pins.map(p=>parseFloat(p.dataset.y)/100*ih*s);
   const cx=px.length?(Math.min(...px)+Math.max(...px))/2:iw*s/2,cy=py.length?(Math.min(...py)+Math.max(...py))/2:ih*s/2;
   ox=Math.max(Math.min(0,W/2-cx),W-iw*s);oy=Math.max(Math.min(0,Hh/2-cy),Hh-ih*s);
   im.style.objectPosition=(iw*s>W?(-ox/(iw*s-W)*100):50).toFixed(1)+'% '+(ih*s>Hh?(-oy/(ih*s-Hh)*100):50).toFixed(1)+'%'}
  else{const col=v.querySelector('.vstage').clientWidth||vw*.55;s=Math.min(1,col/iw,sh/ih);W=Math.round(iw*s);Hh=Math.round(ih*s);v.style.setProperty('--fw',W+'px');v.style.setProperty('--fh',Hh+'px');im.style.objectPosition=''}
  pins.forEach(p=>{const x=ox+parseFloat(p.dataset.x)/100*iw*s,y=oy+parseFloat(p.dataset.y)/100*ih*s;p.hidden=x<12||y<12||x>W-12||y>Hh-12;p.style.setProperty('--x',x.toFixed(0)+'px');p.style.setProperty('--y',y.toFixed(0)+'px')})});
 requestAnimationFrame(placePins)};
const placePins=()=>document.querySelectorAll('#visite .vframe').forEach(fr=>{const R0=fr.getBoundingClientRect();if(!R0.width)return;fr.querySelectorAll('.pin:not([hidden])').forEach(p=>{p.classList.remove('l','b');if(p.dataset.l==null)p.dataset.l=p.classList.contains('l')?'1':'';if(p.dataset.l)p.classList.add('l');
 const sp=p.querySelector('span');let r=sp.getBoundingClientRect();if(r.right>R0.right-8){p.classList.add('l');r=sp.getBoundingClientRect()}if(r.left<R0.left+8){p.classList.remove('l');p.classList.add('b')}})});
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');vio.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});VST.forEach(v=>vio.observe(v));
let vrt;addEventListener('resize',()=>{clearTimeout(vrt);vrt=setTimeout(layoutV,120)});addEventListener('otc:view',()=>setTimeout(layoutV,30));
layoutV();
addEventListener('otc-lang',()=>setTimeout(layoutV,60));
})();

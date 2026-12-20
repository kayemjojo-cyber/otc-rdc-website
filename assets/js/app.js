
// ---------------------------------------------------------------
// LE SAVIEZ-VOUS ? Astuces de la semaine. L'équipe OTC peut modifier
// cette liste librement : une astuce par ligne, entre guillemets.
// La page en affiche une par semaine (semaine ISO), en boucle.
// ---------------------------------------------------------------
const TIPS=[
 "Changez le mot de passe par défaut de l'enregistreur et de chaque caméra dès l'installation.",
 "Placez l'enregistreur dans un local fermé à clé : un voleur qui l'emporte emporte aussi les preuves.",
 "Testez votre alarme et vos sirènes une fois par mois, et notez la date du test.",
 "Une caméra face au soleil couchant ou à un projecteur est éblouie : orientez-la dos à la lumière.",
 "Branchez l'enregistreur, le switch et le routeur sur un onduleur : sans courant, rien n'est enregistré.",
 "Vérifiez que la date et l'heure de l'enregistreur sont justes : une vidéo mal horodatée est difficile à exploiter.",
 "Testez les détecteurs de fumée avec leur bouton de test et dépoussiérez-les régulièrement.",
 "Supprimez les empreintes et badges d'un employé le jour de son départ.",
 "Éclairez les zones filmées la nuit : même une caméra infrarouge donne une image plus nette avec un éclairage d'appoint.",
 "Une clôture électrique doit porter des panneaux d'avertissement bien visibles.",
 "Gardez une copie hors site des vidéos importantes : un incendie ou un vol peut détruire le disque.",
 "Mettez à jour le logiciel interne des caméras et des routeurs : les mises à jour corrigent des failles connues."
];
{
const $=id=>document.getElementById(id);

// clock, Lubumbashi time
const RM=matchMedia('(prefers-reduced-motion: reduce)');

// ISO week, shared by game and tip
const isoWeek=d=>{const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y0=new Date(Date.UTC(t.getUTCFullYear(),0,1));return[t.getUTCFullYear(),Math.ceil(((t-y0)/864e5+1)/7)]};
const[WY,WN]=isoWeek(new Date());
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const SITE='https://otc-rdc.com';

// game: Repérez l'intrus
const SCN=[['Dépôt de nuit',['portail','parking','entrepot','cloture']],['Agence après fermeture',['couloir','parking','portail','quai']],['Site minier, poste de garde',['cloture','portail','quai','parking']],['Magasin après fermeture',['couloir','entrepot','parking','portail']],['Résidence, 2 h du matin',['portail','cloture','parking','couloir']],['Entrepôt logistique',['quai','entrepot','cloture','parking']]];
const NAMES={portail:'Portail',parking:'Parking',entrepot:'Entrepôt',cloture:'Clôture',quai:'Quai',couloir:'Couloir'};
const scene=SCN[WN%SCN.length];
let sd=WY*100+WN;const rr=()=>(sd=(sd*9301+49297)%233280)/233280;
const c1='#17241a',c2='#26382a',c3='#45614a',c4='#86a684';
const R=(x,y,w,h,c,o='')=>`<rect x="${x|0}" y="${y|0}" width="${w|0}" height="${h|0}" fill="${c}" ${o}/>`;
const Ln=(a,b,c,d,s=c3,w=1.5)=>`<line x1="${a|0}" y1="${b|0}" x2="${c|0}" y2="${d|0}" stroke="${s}" stroke-width="${w}"/>`;
const DRAW={
 portail:()=>{let s=R(0,118,320,62,c1)+R(0,62,105,58,c2)+R(215,62,105,58,c2);for(let x=110;x<212;x+=9)s+=Ln(x,70,x,120);s+=Ln(108,70,212,70,c4,2)+R(236+rr()*30,30,40,34,c2)+R(248,38,16,10,c3);return s},
 parking:()=>{let s=R(0,72,320,108,c1);for(let i=0;i<6;i++)s+=Ln(20+i*60,180,70+i*44,84);for(let i=0;i<3;i++){const x=30+i*95+rr()*25,y=110+rr()*30;s+=R(x,y,58,26,c2,'rx="5"')+R(x+10,y-10,36,14,c3,'rx="3"')}return s},
 entrepot:()=>{let s=R(0,128,320,52,c1);for(let i=0;i<3;i++){const x=20+i*105;s+=R(x,30,80,98,'none',`stroke="${c3}"`);for(let y=54;y<128;y+=24)s+=Ln(x,y,x+80,y);for(let k=0;k<3;k++)if(rr()>.3)s+=R(x+4+k*26,y0(k),20,14,c2)}return s;function y0(k){return 38+24*Math.floor(rr()*4)}},
 cloture:()=>{let s=R(0,108,320,72,c1);for(let i=0;i<5;i++)s+=`<circle cx="${(i*72+rr()*30)|0}" cy="${(40+rr()*20)|0}" r="${(18+rr()*10)|0}" fill="${c2}"/>`;for(let x=8;x<320;x+=26)s+=Ln(x,58,x,116,c3,2);for(const y of[66,80,94,108])s+=Ln(0,y,320,y,c4,1);return s},
 quai:()=>{let s=R(0,122,320,58,c1);for(let i=0;i<3;i++){s+=R(14+i*104,36,86,86,c2);for(let y=46;y<120;y+=10)s+=Ln(14+i*104,y,100+i*104,y,c1,1)}s+=R(120+rr()*60,74,96,56,c3)+R(0,118,320,6,c4);return s},
 couloir:()=>`<path d="M0 0L120 60V122L0 180Z" fill="${c2}"/><path d="M320 0L200 60V122L320 180Z" fill="${c2}"/><path d="M120 122H200L320 180H0Z" fill="${c1}"/>`+R(120,60,80,62,'#0b120d')+R(38,70,26,70,c3)+R(258,70,26,70,c3)+R(146,70,28,52,c2)
};
const figure='<circle cx="0" cy="-26" r="4.6"/><path d="M-5 -20Q0 -22 5 -20L7 -6H4.5V9H1.2L0 -2L-1.2 9H-4.5V-6H-7Z"/>';
const dogP='<path d="M-14 -8H8L12 -14H15L16 -9L13 -6V0H11V-5H-9V0H-11V-5L-15 -9Z"/>';
// cover objects (crates, low walls) the intruder can hide behind from round 3; text-free zone is y 30..152
const COV=[0,1,2,3].map(()=>[0,1].map(k=>({x:(36+k*140+rr()*90)|0,y:(104+rr()*18)|0,w:40,h:26})));
const DIST=['lamp','shadow','dog','lamp'].map(v=>v).sort(()=>rr()-.5);
const distr=(t,i)=>{const x=(40+rr()*230)|0;
 if(t==='lamp')return `<g class="flk" style="animation-delay:-${(i*1.3).toFixed(1)}s"><circle cx="${x}" cy="42" r="14" fill="#cfe3c9" opacity=".12"/><circle cx="${x}" cy="42" r="4" fill="#e4f2df"/></g>`;
 if(t==='shadow')return `<ellipse class="sway" cx="${x}" cy="${(120+rr()*20)|0}" rx="46" ry="12" fill="#000" opacity=".3"/>`;
 return `<g class="walk" style="animation-delay:-${(rr()*8).toFixed(1)}s"><g transform="translate(0 146)" fill="#5d7c5c">${dogP}</g></g>`};
$('gscene').setAttribute('data-split','');$('gscene').innerHTML=`<span>${scene[0]}</span> · S${WN}`;
const noise=i=>{let d='';for(let k=0;k<46;k++)d+=`<rect x="${(rr()*64)|0}" y="${(rr()*64)|0}" width="${1+(rr()*2|0)}" height="1" fill="#fff"/>`;return `<pattern id="nz${i}" width="64" height="64" patternUnits="userSpaceOnUse"><g opacity=".14">${d}</g></pattern>`};
$('feeds').innerHTML=scene[1].map((t,i)=>`<button class="feed" type="button" data-i="${i}" aria-label="CAM-0${i+1} ${NAMES[t]}"><svg class="flick" style="animation-delay:-${(i*1.7).toFixed(1)}s" viewBox="0 0 320 180" aria-hidden="true"><defs><pattern id="sl${i}" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".35"/></pattern>${noise(i)}</defs><rect width="320" height="180" fill="#0b120d"/>${DRAW[t]()}${distr(DIST[i],i)}<g class="intr" id="in${i}"><g class="fig">${figure}</g><circle class="hit" r="22" cy="-10" fill="transparent"/></g><g class="intr" id="gd${i}"><g fill="#a9c4a3">${figure}</g><rect x="-6.5" y="-19" width="13" height="9" fill="#f2fbe8"/><rect x="-6.5" y="-14" width="13" height="1.6" fill="#7d9a78"/><circle class="ghit" r="20" cy="-10" fill="transparent"/></g><g pointer-events="none">${COV[i].map(c=>`<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="${c2}" stroke="${c3}"/><line x1="${c.x}" y1="${c.y+9}" x2="${c.x+c.w}" y2="${c.y+9}" stroke="${c3}"/>`).join('')}</g><g pointer-events="none"><rect class="found" id="fd${i}" width="30" height="50" fill="none" stroke="#E3262B" stroke-width="2"/></g><rect class="nz" x="-64" y="-64" width="448" height="308" fill="url(#nz${i})" pointer-events="none"/><rect width="320" height="180" fill="url(#sl${i})" pointer-events="none"/><circle cx="12" cy="14" r="3.5" fill="#E3262B"/><text class="ftxt" x="22" y="18">CAM-0${i+1}</text><text class="ftxt ts" x="310" y="18" text-anchor="end"></text><text class="ftxt" x="10" y="170">${NAMES[t]}</text></svg></button>`).join('');
const feeds=[...document.querySelectorAll('.feed')];
const fts=new Intl.DateTimeFormat('fr-FR',{timeZone:'Africa/Lubumbashi',hour:'2-digit',minute:'2-digit',second:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'});
const stamp=()=>{const t=fts.format(new Date());document.querySelectorAll('.ts').forEach(e=>e.textContent=t)};stamp();setInterval(stamp,1000);
const G={on:false,round:0,score:0,cur:-1,t0:0,dur:10000,raf:0,to:0,active:false,box:null};
const durFor=r=>10000-(r-1)*1250;
const mix=(a,b,t)=>'#'+[1,3,5].map(k=>Math.round(parseInt(a.substr(k,2),16)*(1-t)+parseInt(b.substr(k,2),16)*t).toString(16).padStart(2,'0')).join('');
const stat=t=>{$('gstat').textContent=t};
const best=()=>+(store.get('otc-intrus-best')||0);
const showBest=()=>{const b=best();$('gbest').textContent=b?b+' / 1000':'—'};showBest();
const hideAll=()=>document.querySelectorAll('.intr,.found').forEach(e=>e.classList.remove('show'));
const R1=(a,b)=>a+Math.random()*(b-a);
const nextRound=()=>{hideAll();if(G.round>=5)return endGame();G.round++;G.dur=durFor(G.round);$('gr').textContent=G.round;$('gt').textContent=(G.dur/1000).toFixed(1);$('gbar').style.transform='scaleX(1)';G.active=false;stat(`Manche ${G.round} : ${(G.dur/1000).toFixed(1).replace('.',',')} s pour repérer l'intrus.`);G.to=setTimeout(spawn,700+Math.random()*1300)};
const place=(id,x,y,sx,sy)=>{$(id).setAttribute('transform',`translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${sx.toFixed(2)} ${sy.toFixed(2)})`);$(id).classList.add('show')};
const spawn=()=>{const r=G.round,t=(r-1)/4,i=Math.floor(Math.random()*4);
 const s=1.05-.45*t+R1(-.06,.06),crouch=r>=4&&Math.random()<.5,sy=crouch?s*.7:s;
 let x,y;
 if(r>=3){const c=COV[i][Math.random()<.5?0:1];x=c.x+R1(8,c.w-8);y=c.y+c.h*.55}
 else{x=R1(30,290);y=R1(30+32*sy,152-10*sy)}
 const fg=$('in'+i).querySelector('.fig');fg.setAttribute('fill',mix('#b8d4b0','#47634c',t));fg.setAttribute('opacity',(.85-.2*t).toFixed(2));
 $('in'+i).querySelector('.hit').setAttribute('r',(28/Math.min(s,sy)).toFixed(0));place('in'+i,x,y,s,sy);
 G.box={i,x:x-15*s,y:y-34*sy,w:30*s,h:46*sy};
 if(r>=2&&Math.random()<.75){const j=Math.random()<.8?(i+1+Math.floor(Math.random()*3))%4:i;let gx=R1(30,290);if(j===i&&Math.abs(gx-x)<50)gx=x>160?x-90:x+90;place('gd'+j,gx,R1(70,142),.95,.95)}
 G.cur=i;G.active=true;G.t0=performance.now();tickT()};
const reveal=()=>{const b=G.box,f=$('fd'+b.i);f.setAttribute('x',b.x.toFixed(0));f.setAttribute('y',b.y.toFixed(0));f.setAttribute('width',b.w.toFixed(0));f.setAttribute('height',b.h.toFixed(0));f.classList.add('show')};
const tickT=()=>{if(!G.active)return;const left=Math.max(0,G.dur-(performance.now()-G.t0));$('gt').textContent=(left/1000).toFixed(1);$('gbar').style.transform=`scaleX(${left/G.dur})`;if(left<=0){G.active=false;reveal();stat(`Trop tard : l'intrus était sur la caméra ${G.cur+1}.`);G.to=setTimeout(nextRound,1600);return}G.raf=requestAnimationFrame(tickT)};
const hit=()=>{const left=Math.max(0,G.dur-(performance.now()-G.t0)),pts=100+Math.round(100*left/G.dur);G.active=false;cancelAnimationFrame(G.raf);G.score+=pts;$('gs').textContent=G.score;reveal();stat(`Repéré ! +${pts} points.`);G.to=setTimeout(nextRound,1100)};
const flash=b=>{b.classList.remove('miss');void b.offsetWidth;b.classList.add('miss')};
const miss=b=>{flash(b);stat('Rien ici, cherchez encore.')};
const guard=b=>{flash(b);G.score=Math.max(0,G.score-50);$('gs').textContent=G.score;stat("C'est le vigile ! −50 points.")};
feeds.forEach(b=>b.addEventListener('click',e=>{if(!G.active)return;const i=+b.dataset.i;
 if(e.detail===0){i===G.cur?hit():miss(b);return}
 if(i===G.cur&&e.target.closest('.hit'))hit();else if(e.target.closest('.ghit'))guard(b);else miss(b)}));
const startGame=()=>{clearTimeout(G.to);cancelAnimationFrame(G.raf);G.on=true;G.round=0;G.score=0;$('gs').textContent=0;$('gover').hidden=true;feeds[0].focus({preventScroll:true});{const c=document.querySelector('#jeu .console'),r=c&&c.getBoundingClientRect();if(r&&(r.top<56||r.top>innerHeight*.35))scrollTo({top:scrollY+r.top-64,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}nextRound()};
const endGame=()=>{G.on=false;const b=best(),rec=G.score>b;if(rec)store.set('otc-intrus-best',G.score);showBest();
 const msg=G.score>=800?'Œil de vigile. Vos caméras sont entre de bonnes mains.':G.score>=500?'Bon réflexe. Les dernières manches sont dures : une PTZ et une alarme font ce travail sans relâche.':'L\'intrus est souvent passé. Sur un vrai site, une alarme vous aurait prévenu.';
 const share='https://wa.me/?text='+encodeURIComponent(`J'ai fait ${G.score}/1000 à « Repérez l'intrus » d'OTC (scène : ${scene[0]}). À toi : ${SITE}`);
 $('gh').textContent=`${G.score} / 1000${rec?' · nouveau record':''}`;$('gp').textContent=msg;
 $('gbtns').innerHTML=`<button class="btn" id="gagain" type="button">Rejouer</button><a class="tl" href="${share}" target="_blank" rel="noopener">Défier un ami sur WhatsApp →</a><a class="tl" href="#contact" data-svc="Vidéosurveillance">Demander un devis caméras →</a>`;
 $('gagain').addEventListener('click',startGame);$('gover').hidden=false;stat('Partie terminée.');$('gagain').focus({preventScroll:true})};
$('gstart').addEventListener('click',startGame);

// security score
const TYPES=[['maison','Maison'],['commerce','Commerce'],['entrepot','Entrepôt'],['banque','Banque'],['mine','Site minier']];
const WT={maison:[20,20,25,10,10,15],commerce:[10,25,20,15,15,15],entrepot:[20,20,15,15,15,15],banque:[5,20,20,20,20,15],mine:[20,20,10,20,15,15]};
const QS=[
 ['Le site est-il fermé par une clôture ou un mur sécurisé ?','Clôture électrique et barrière motorisée','Ferme le périmètre et contrôle les entrées de véhicules.'],
 ['Des caméras filment-elles la nuit ?','Caméras à vision nocturne, PTZ pour les grands sites','Hikvision, enregistrement continu, consultation sur téléphone.'],
 ['Avez-vous une alarme anti-intrusion ?','Alarme anti-intrusion et détection incendie','Détecteurs, sirènes et centrale reliés à la vidéosurveillance.'],
 ['L\'accès aux zones sensibles est-il contrôlé ?','Contrôle d\'accès biométrique','Lecteurs à empreintes digitales et pointage KAZI TIME.'],
 ['Les vidéos sont-elles consultables ou copiées hors du site ?','Accès à distance et liaison Internet fiable','Réseau, Wi-Fi professionnel et Internet satellite Starlink.'],
 ['Avez-vous une alimentation de secours ?','Électricité et groupe électrogène','Pour garder caméras et alarmes en marche pendant les coupures.']
];
window.OTC_WT=WT;window.OTC_QS=QS;
$('stype').innerHTML=TYPES.map(([k,t],i)=>`<label><input type="radio" name="stype" id="st-${k}" value="${k}"${i===2?' checked':''}><span>${t}</span></label>`).join('');
$('sqs').innerHTML=QS.map(([q],i)=>`<div class="q" role="radiogroup" aria-labelledby="ql${i}"><span id="ql${i}">${q}</span><div class="yn"><label><input type="radio" name="q${i}" id="q${i}y" value="y"><span>Oui</span></label><label><input type="radio" name="q${i}" id="q${i}n" value="n"><span>Non</span></label></div></div>`).join('');
let shown=0,anim=0;
const countTo=v=>{cancelAnimationFrame(anim);if(RM.matches){shown=v;$('snum').textContent=v;return}const s=shown,t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/700);shown=Math.round(s+(v-s)*(1-(1-k)**3));$('snum').textContent=shown;if(k<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)};
const upd=()=>{const ty=(document.querySelector('[name=stype]:checked')||{}).value||'entrepot',w=WT[ty];
 const ans=QS.map((_,i)=>(document.querySelector(`[name=q${i}]:checked`)||{}).value);const n=ans.filter(Boolean).length;
 const sc=ans.reduce((a,v,i)=>a+(v==='y'?w[i]:0),0);
 $('sarc').style.strokeDashoffset=100-sc;countTo(sc);
 $('sverd').textContent=n<6?'Répondez aux 6 questions':sc>=80?'Site bien protégé':sc>=50?'Protection partielle':'Site exposé';
 $('sinfo').textContent=`${n} / 6 réponses · pondération : ${TYPES.find(t=>t[0]===ty)[1].toLowerCase()}`;
 const miss=ans.map((v,i)=>[v,i]).filter(([v])=>v==='n').sort((a,b)=>w[b[1]]-w[a[1]]);
 $('srecos').innerHTML=miss.length?miss.map(([,i])=>`<li data-split><span class="acc">+${w[i]} points</span><b>${QS[i][1]}</b><span>${QS[i][2]}</span></li>`).join(''):`<li><b>${n<6?'Les recommandations apparaissent avec vos réponses « Non ».':'Aucune lacune évidente.'}</b><span>${n<6?'':'Un audit sur place vérifie la qualité de l\'installation.'}</span></li>`;
 const txt=`Bonjour OTC, j'ai fait le score de sécurité.\nType de site : ${TYPES.find(t=>t[0]===ty)[1]}\nScore : ${sc}/100\n`+QS.map((q,i)=>`${q[0]} → ${ans[i]==='y'?'Oui':ans[i]==='n'?'Non':'—'}`).join('\n')+`\nJe souhaite un devis.`;
 $('swa').href='https://wa.me/243992162000?text='+encodeURIComponent(txt);
 window.OTC_diag={type:ty,miss:miss.map(([,i])=>i),score:sc,n};dispatchEvent(new Event('otc-diag'))};
document.querySelector('.sc').addEventListener('change',upd);upd();

// storage calculator
const BR={h264:{2:4,4:8,8:16},h265:{2:2,4:4,8:8}};
const nf=(v,d=1)=>v.toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
const num=(id,lo,hi)=>Math.min(hi,Math.max(lo,Math.round(+$(id).value)||lo));
window.OTC_tb=(n,r,c,h,d)=>{const br=BR[c][r];const day=n*br/8*3600*h/1000;return{day,tb:day*d/1000,br}};
const calc=()=>{const n=num('c-n',1,512),r=$('c-r').value,c=$('c-c').value,h=num('c-h',1,24),d=num('c-d',1,365),br=BR[c][r];
 const day=n*br/8*3600*h/1000,tb=day*d/1000;$('cbig').setAttribute('data-split','');$('srecos').setAttribute('data-split','');
 $('cbig').innerHTML='';$('cbig').append(nf(tb,tb<100?1:0));const sm=document.createElement('small');sm.textContent='To';$('cbig').append(sm);
 $('cday').textContent=nf(day,0)+' Go';$('cmar').textContent=nf(tb*1.1)+' To';$('cdisk').textContent=String(Math.max(1,Math.ceil(tb*1.1/8)));
 $('chyp').textContent=`Hypothèse : enregistrement continu à 25 images/s, débit constant de ${br} Mb/s par caméra (${r} MP, ${c==='h264'?'H.264':'H.265'}). Débits courants retenus : H.264 à 4, 8 et 16 Mb/s pour 2, 4 et 8 MP, H.265 environ deux fois moins. L'enregistrement sur détection de mouvement réduit fortement le besoin.`};
$('cform').addEventListener('input',calc);$('cform').addEventListener('change',calc);calc();

// weekly tip
let ti=WN%TIPS.length;$('tipw').textContent=WN;
const showTip=()=>{$('tipt').textContent=TIPS[ti]};showTip();
$('tipn').addEventListener('click',()=>{ti=(ti+1)%TIPS.length;showTip()});

// links that preselect the quote form
document.addEventListener('click',e=>{const a=e.target.closest('[data-svc]');if(a){const c=[...document.querySelectorAll('#quote input[name=svc]')].find(x=>x.value===a.dataset.svc||a.dataset.svc.startsWith(x.value.split(' ')[0]));if(c)c.checked=true}});

const S=[
 ['Vidéosurveillance','Caméras HD et PTZ, enregistrement continu et consultation à distance depuis le téléphone.','Hikvision · Caméras PTZ · Mur d\'écrans'],
 ['Alarmes intrusion et incendie','Systèmes filaires et sans fil, reliés à la vidéosurveillance pour une alerte immédiate.','Détecteurs de mouvement · Sirènes · Centrale incendie'],
 ['Sécurité périmétrique','Fermeture et contrôle des limites du site et des entrées de véhicules.','Clôture électrique · Barrière motorisée · Portail automatique'],
 ['Contrôle d\'accès et présence','Accès biométriques et suivi de présence du personnel.','ZKTeco · Pointeuse à empreintes · KAZI TIME'],
 ['Réseaux et Internet','Câblage, fibre et Wi-Fi d\'entreprise, Internet satellite pour les sites isolés.','UniFi · Ubiquiti NanoStation · Starlink'],
 ['Téléphonie IP','Téléphonie d\'entreprise et solutions IP pour bureaux et sites.','Postes Yealink · Cisco · Solutions IP'],
 ['Géolocalisation GPS','Suivi des véhicules en temps réel et coupure moteur à distance.','Traceurs GPS · Coupure moteur · Suivi de flotte'],
 ['Électricité et climatisation','Installations électriques et climatisation de vos locaux.','Électricité · Climatisation · Groupes électrogènes']
];
const SM=[["OTC vous propose diverses installations et équipements de sécurité pour lutter contre les tentatives d'intrusion : systèmes de vidéosurveillance, détection anti-intrusion ou encore caméra de surveillance. Installation de caméras IP HD et 4K, caméras PTZ, enregistreurs et logiciels de gestion vidéo. Visionnage à distance sur téléphone, détection intelligente d'intrusion et export des vidéos en cas d'incident.", ["Systèmes de vidéosurveillance : installation de caméras de surveillance pour protéger vos locaux contre les intrusions.", "Détection anti-intrusion : mise en place de systèmes pour prévenir les tentatives d'effraction."]], ["OTC vous aide à choisir parmi différents types d'alarmes et vous propose également l'installation d'alarmes anti-intrusion. OTC installe des systèmes d’alarme anti-intrusion filaires et sans fil, des détecteurs de mouvement, des sirènes et des centrales de détection incendie, reliés à la vidéosurveillance pour une alerte immédiate.", ["Alarmes anti-intrusion filaires et sans fil", "Détecteurs de mouvement intelligents", "Panneaux de contrôle centralisés", "Sirènes et dispositifs de dissuasion", "Interconnexion avec la vidéosurveillance"]], ["Systèmes de sécurité électrique : installation de clôtures électriques pour protéger vos locaux contre les intrusions. Automatisation des portails : installation de motorisations pour portails à battants, offrant confort et sécurité.", ["Clôture électrique", "Systèmes de barrières motorisées automatiques", "Motorisation de portails à battants"]], ["Simplifiez la gestion de votre personnel avec nos solutions de pointage par empreinte digitale. Grâce à l'enregistrement biométrique de vos employés, suivez avec précision les heures de présence, renforcez la sécurité des accès et facilitez le calcul de la paie. Gérez vos entrées et sorties en toute sécurité avec nos systèmes de contrôle d’accès : fiabilité, traçabilité et protection optimale.", ["Gestion de présence du personnel : suivi des présences, absences et gestion de la paie", "Contrôle d'accès : solutions pour sécuriser les accès à vos installations"]], ["Optimisez vos infrastructures avec les solutions réseau OTC. OTC vous propose plusieurs systèmes de câblage réseau pour votre entreprise : nos experts interviennent pour l'installation du Wi-Fi, de la fibre optique et la configuration des équipements informatiques (routeurs, UniFi, Ubiquiti, NanoStation…). Nous assurons l’installation, le câblage et la configuration complète des équipements réseau tels que switchs, routeurs, antennes et points d’accès. Nos services garantissent une connectivité fiable, performante et sécurisée, adaptée aux besoins de votre entreprise, tout en facilitant la gestion et l’expansion de votre réseau informatique.", ["Installation de réseaux informatiques : systèmes de câblage adaptés aux besoins spécifiques de votre entreprise", "Installation de Wi-Fi et fibre optique : une connectivité rapide et fiable", "Configuration des équipements : routeurs et switchs Cisco, UniFi, Ubiquiti, NanoStation…"]], ["Optimisez vos communications avec les solutions de téléphonie d’entreprise. Nous assurons l’installation et la configuration de systèmes téléphoniques IP et analogiques pour votre entreprise, garantissant des appels clairs, des connexions fiables et une collaboration fluide au sein de vos équipes.", ["Installation et gestion de standards téléphoniques IP ou classiques"]], ["Surveillez vos véhicules en temps réel avec nos traceurs GPS : sécurité, précision et contrôle total de vos déplacements. Camions, bus, jeeps, voitures et motos.", ["Localisation en temps réel", "Alertes de mouvement ou de vibration", "Zone de sécurité (géorepérage ou geo-fence)", "Batterie longue durée", "Application mobile / plateforme web", "Historique des trajets", "Coupure du moteur à distance", "Écoute à distance / micro intégré", "Installation facile ou discrète"]], ["OTC-RDC propose des services complets en électricité générale, destinés aux entreprises, industries, institutions publiques et habitations privées. Nous concevons, installons, mettons en service et assurons la maintenance de vos installations électriques selon les normes en vigueur.", ["Études techniques et dimensionnement des installations électriques", "Installation des réseaux électriques basse et moyenne tension", "Distribution électrique : coffrets, armoires, tableaux, disjoncteurs", "Branchement d’éclairage intérieur/extérieur et prises de courant", "Mise à la terre et protection contre les surtensions et la foudre", "Sécurisation et câblage pour les équipements sensibles (serveurs, caméras…)", "Rénovation, extension ou mise aux normes des installations existantes", "Vente et installation de groupes électrogènes et d'inverseurs automatiques (Perkins UK, alternateur Stamford UK, capotage silencieux étanche)", "Climatisation : fourniture et pose pour bureaux et salles serveurs"]]];
const PH=[{"s": "assets/images/e92c6c9a3a.webp", "a": "Technicien OTC en tenue orange installant des caméras de vidéosurveillance", "w": 255, "h": 170}, {"s": "assets/images/f2a4be037f.webp", "a": "Technicien OTC posant une centrale d'alarme sur un site", "w": 255, "h": 170}, {"s": "assets/images/94a02a5f34.webp", "a": "Caméra PTZ sur mât au-dessus d'une clôture électrique installée par OTC", "w": 360, "h": 240}, {"s": "assets/images/scene-7947a81bcb.webp", "a": "Pointeuse biométrique à empreinte digitale installée au mur", "w": 360, "h": 240}, {"s": "assets/images/3138a47d82.webp", "a": "Baie de brassage et câblage réseau installés par OTC", "w": 255, "h": 170}, {"s": "assets/images/e1972ed36d.webp", "a": "Standard téléphonique installé dans un local technique", "w": 360, "h": 240}, {"s": "assets/images/df2e2d6c1f.webp", "a": "Technicien OTC installant un traceur GPS dans la cabine d'un camion", "w": 360, "h": 240}, null];
const RID=['svc-video','svc-alarmes','svc-perimetre','svc-acces','svc-reseaux','svc-tel','svc-gps','svc-elec'];
const WA='https://wa.me/243992162000?text=';const wam=t=>WA+encodeURIComponent(t);
const P=[
 {n:'HaySight',t:"Une alarme vous dit quel équipement réseau est tombé, et où.",e:'📡',a:'#38bdf8',b:'#1d4ed8',c:'Supervision réseau',
  d:'Surveillance en temps réel de vos switchs, routeurs, caméras, NVR, serveurs et PC, avec une alarme immédiate qui indique l\'équipement en panne et son emplacement.',
  terms:'Essai gratuit 15 jours · Windows 10 / 11 & Server · Fonctionne sans Internet · Français / English',
  acts:[['⬇ Télécharger l\'essai gratuit','https://www.otc-rdc.com/telechargements/dl.php?l=haysight',1],['Demander une démo',wam('Bonjour OTC, je souhaite une démonstration de HaySight.')]],
  note:'Fichier ZIP · environ 11 Mo · Windows 10, 11 et Windows Server',
  h:'État du réseau',s:'1 alerte',rows:[['Switch bâtiment B','Baie 2, étage 1','<span class="al">● Hors ligne · 2 min</span>'],['Routeur principal','Latence 4 ms','● En ligne'],['Enregistreur caméras','32 caméras','● En ligne'],['Antenne Starlink','180 Mb/s','● En ligne']],
  f:[['Alarme immédiate et vocale','Fenêtre rouge, sirène et voix qui annonce l\'équipement en panne et son emplacement exact, jusqu\'à l\'acquittement.'],['Surveillance en temps réel','Ping automatique et test des ports (ICMP + TCP). Statuts clairs : en ligne, lent, hors service.'],['Détection « Pas d\'Internet »','Contrôle permanent de la sortie Internet (8.8.8.8) avec bannière d\'alerte en cas de coupure.'],['Découverte automatique','Scannez un sous-réseau : HaySight trouve vos équipements et devine leur type en un clic.'],['Rapports d\'audit','Disponibilité sur 24 h, historique des pannes, recommandations. Export Excel et PDF.'],['Alertes e-mail','Fiche complète de l\'équipement envoyée par e-mail à vos responsables, en français ou en anglais.'],['Accessible de partout','Ouvrez le tableau de bord depuis n\'importe quel PC ou téléphone du réseau, ou sur un écran mural.'],['Vos propres types','Pointeuse, onduleur, NAS, contrôle d\'accès… ajoutez vos catégories avec icône et ports à tester.'],['Sécurisé et autonome','Vos données restent chez vous. Compte protégé, récupération du mot de passe, aucun cloud requis.']],
  x:`<p><b>Voyez tout votre réseau. Avant que la panne vous voie.</b> HaySight surveille en continu vos switchs, routeurs, caméras, NVR, serveurs et PC. Dès qu'un équipement tombe, une alarme vous dit lequel et où il se trouve, en quelques secondes. Un seul logiciel, installé sur un serveur ou un PC, pour superviser et auditer l'ensemble de vos équipements.</p>
  <p><b>Alarme intelligente.</b> Quand un équipement tombe, vous savez lequel et où il se trouve. Fini les pannes découvertes des heures plus tard : HaySight confirme la coupure en quelques secondes et prévient immédiatement votre équipe.</p><ul><li>Nom, type, adresse IP, marque et modèle de l'équipement</li><li>Emplacement précis : bâtiment, étage, bureau, baie, port du switch</li><li>Annonce vocale répétée jusqu'à ce que quelqu'un acquitte l'alerte</li><li>Journal horodaté de chaque panne et de chaque rétablissement</li></ul>
  <p><b>Compatibilité.</b> Toutes marques : Hikvision, Dahua, Cisco, MikroTik, Ubiquiti, TP-Link, HP, Dell… dès qu'ils ont une adresse IP. Switch, routeur, pare-feu, caméra IP, NVR / DVR, téléphone IP, serveur, PC, imprimante, point d'accès Wi-Fi, pointeuse, onduleur.</p>
  <p><b>15 s</b> entre deux contrôles de chaque équipement · <b>2 s</b> pour confirmer une panne et déclencher l'alarme · <b>10 +</b> types d'équipements, et les vôtres en plus · <b>24/7</b> surveillance continue, même sans personne devant l'écran.</p>
  <p><b>Mise en route : opérationnel en moins de 10 minutes.</b> Aucune compétence en programmation nécessaire. Téléchargez la version d'essai de 15 jours, avec toutes les fonctionnalités · copiez HaySight sur le serveur ou le PC qui reste allumé et lancez-le · ajoutez vos équipements un par un, en masse ou par la découverte automatique · HaySight surveille 24 h/24 et vous alerte au moindre problème.</p>
  <table class="offers"><tr><th>Essai gratuit</th><td>0 $ / 15 jours. Pour découvrir HaySight sur votre propre réseau. Toutes les fonctionnalités, équipements illimités, alarme vocale et e-mails, sans engagement.</td></tr><tr><th>Licence HaySight</th><td>Sur devis, selon le nombre d'équipements et la durée. Activation immédiate, mises à jour incluses, support OTC par téléphone et WhatsApp, licence annuelle ou perpétuelle.</td></tr><tr><th>Clé en main par OTC</th><td>Sur mesure. Nos techniciens installent et configurent tout pour vous : audit de votre réseau, installation et paramétrage complets, écran de supervision mural, formation de votre équipe.</td></tr></table>
  <details class="more-d sm"><summary>Questions fréquentes</summary><div class="dd"><dl class="faq">
  <dt>Sur quel ordinateur installer HaySight ?</dt><dd>Sur un serveur ou un PC Windows 10, 11 ou Windows Server qui reste allumé et qui est relié au même réseau que vos équipements. Le tableau de bord s'ouvre ensuite depuis n'importe quel PC ou téléphone du réseau.</dd>
  <dt>Faut-il une connexion Internet ?</dt><dd>Non. HaySight fonctionne entièrement sur votre réseau local. Internet sert seulement à vérifier que votre sortie Internet fonctionne et, si vous le souhaitez, à envoyer les alertes par e-mail.</dd>
  <dt>Combien d'équipements puis-je surveiller ?</dt><dd>Pendant l'essai, sans limite. Avec la licence, selon la formule choisie : de quelques dizaines à plusieurs centaines d'équipements.</dd>
  <dt>Mes données sont-elles envoyées quelque part ?</dt><dd>Non. Toutes les données restent sur votre serveur. Aucun cloud, aucun abonnement en ligne.</dd>
  <dt>Comment obtenir ma licence après l'essai ?</dt><dd>Dans le menu « Licence » de HaySight, copiez votre identifiant machine et envoyez-le à OTC. Vous recevez votre clé de licence, vous la collez, et toutes les fonctionnalités sont réactivées immédiatement.</dd>
  <dt>Windows affiche un avertissement au lancement, est-ce normal ?</dt><dd>Oui. Au premier lancement, Windows peut afficher « Windows a protégé votre ordinateur ». Cliquez sur « Informations complémentaires » puis « Exécuter quand même ».</dd></dl></div></details>`},
 {n:'GestionSoins',t:"Les factures de soins de vos agents, sans erreur de calcul.",e:'🩺',a:'#34d399',b:'#047857',c:'Facturation des soins',
  d:'La facturation des soins sous convention, enfin claire, exacte et rapide. Enregistrez les soins de chaque agent et de ses ayants droit, produisez vos factures mensuelles détaillées en quelques clics et rapprochez vos totaux avec les relevés de l\'établissement de soins.',
  terms:'Essai gratuit 30 jours · Windows · Un poste ou tout un réseau',
  acts:[['Demander l\'essai gratuit de 30 jours',wam('Bonjour OTC, je souhaite l\'essai gratuit de 30 jours de GestionSoins.')],['Demander une démonstration',wam('Bonjour OTC, je souhaite une démonstration de GestionSoins.')]],
  h:'Factures · novembre',s:'3 prestataires',rows:[['Clinique A','42 agents','4 860 $'],['Centre médical B','17 agents','1 935 $'],['Pharmacie C','29 agents','2 410 $'],['<b>Grand total</b>','','<b>9 205 $</b>']],
  f:[['Agents et ayants droit','Matricule, épouse, enfants : chaque bénéficiaire a sa propre facture, avec tous ses passages.'],['Saisie par rubrique','Consultation, laboratoire, imagerie, radiologie, hospitalisation, pharmacie, actes… avec vos tarifs.'],['Factures en un clic','Avec ou sans détail, aperçu, PDF, impression des seules pages choisies, montant en lettres.'],['GRAND TOTAL automatique','Par mois et par période (trimestre…), détail par rubrique, rapport par matricule, export Excel.'],['Rapprochement des totaux','Vos montants vérifiés contre les relevés de l\'hôpital ou de la clinique. Fusion des doublons, reprise de vos anciennes factures.'],['Sécurité et réseau','Plusieurs postes en réseau, comptes administrateur et utilisateur, mots de passe, blocage après 3 essais.']],
  x:`<p>Facturez les soins de vos agents et de leurs familles sans erreur de calcul, et sortez vos factures et vos grands totaux en quelques clics.</p><p><b>Fini les erreurs d'addition :</b> chaque total est recalculé ligne par ligne. <b>Des heures gagnées :</b> ce qui prenait des jours se fait en quelques minutes. <b>Prêt pour vos conventions :</b> entreprises et organismes conventionnés dans une seule base.</p><p><b>Pour qui ?</b> Hôpitaux, polycliniques, centres de diagnostic, ainsi que les entreprises, ministères et administrations liés par une convention de soins médicaux.</p>`},
 {n:'OTDC MédiGest',t:"Toute votre clinique dans un seul programme, même sans Internet.",e:'🏥',a:'#fb7185',b:'#be123c',c:'Gestion hospitalière',
  d:'Toute votre clinique dans un seul programme, sur votre réseau. Réception, caisse, laboratoire, pharmacie, entreprises abonnées, dépenses et rapports : chaque service travaille sur les mêmes données, en temps réel, même sans Internet.',
  terms:'Démo gratuite · Réseau local · Sans Internet · FC / USD',
  acts:[['Demander une démonstration',wam('Bonjour OTC, je souhaite une démonstration de OTDC MédiGest.')],['Demander un devis','#contact']],
  h:'Patients du jour',s:'Mode hors ligne',rows:[['Consultation générale','En attente','8'],['Laboratoire','En cours','5'],['Pharmacie','Délivrances','12'],['Hospitalisation','Lits occupés','14 / 20']],
  f:[['Patients et facturation','Code patient unique, patients privés et entreprises, ayants droit par matricule. Reçus au modèle du carnet ou ticket 80 mm, montant en lettres, FC et USD.'],['Laboratoire','Catalogue d\'examens par catégorie, valeurs de référence, saisie et validation des résultats, bulletin d\'analyses imprimable.'],['Pharmacie et stock','Tarif privé et tarif entreprise, sorties par patient et par service (labo, maternité, infirmerie…), alertes de stock, inventaire.'],['Entreprises abonnées','Facture globale mensuelle avec ou sans forfait, au format de vos factures papier. Statistiques des agents et enfants consultés.'],['Impayés, dépenses et rapports','Crédits privés et dettes des entreprises, acomptes, commissions. Dépenses par type, solde de caisse, rapports du jour au mois en PDF et Excel.'],['Sécurité et contrôle','Un compte par personne (réception, caisse, labo, médecin…), mots de passe, suppressions réservées à l\'administrateur et tracées.']],
  x:`<p><b>Un seul programme :</b> tous les services sur les mêmes données, en temps réel. <b>Même sans Internet :</b> le programme tourne sur un serveur de la clinique. <b>Accompagnement complet :</b> installation, formation du personnel et assistance par notre équipe.</p><p>Conçu avec une polyclinique de Lubumbashi, à partir de ses vrais carnets de reçus, listes d'examens et factures d'entreprise. Pensé pour les réalités de la RDC : pas d'abonnement Internet, rien à installer sur chaque poste, redémarrage automatique après une coupure de courant, sauvegardes automatiques deux fois par jour, francs congolais et dollars avec le taux du jour. Installation, formation du personnel et assistance par notre équipe.</p>`},
 {n:'KAZI TIME',t:"Suivez la présence de vos employés depuis n'importe où.",e:'⏱️',a:'#fbbf24',b:'#ea580c',c:'Pointage 100 % cloud',
  d:'Gérez vos employés depuis n\'importe où dans le monde. Vos employés pointent sur place par visage, empreinte ou carte ; les pointages sont envoyés automatiquement dans le cloud, et vous voyez en direct qui est présent, en retard ou absent, sur tous vos sites.',
  terms:'Démo gratuite · 100 % cloud · Visage · empreinte · carte · Multi-sites',
  acts:[['Demander une démonstration gratuite',wam('Bonjour OTC, je souhaite une démonstration de KAZI TIME.')]],
  h:'Présences en direct',s:'07:52',rows:[['Siège','Lubumbashi','46 / 50'],['Dépôt','Likasi','21 / 24'],['Site','Kolwezi','88 / 96']],
  f:[['Tableau de bord en ligne','Présents, retards et absents en direct.'],['Plusieurs sites et villes','Réunis sur un seul tableau de bord.'],['Rien à installer chez vous','Un navigateur suffit, sur ordinateur ou téléphone.'],['Retards, absences, heures sup.','Calculés automatiquement.'],['Visage, empreinte ou carte','Impossible de pointer pour un collègue.'],['Aucune donnée perdue','Synchronisation au retour d\'Internet.']],
  x:`<p>Pointage sur place (visage, empreinte ou carte) → envoi automatique dans le cloud sécurisé, sans intervention → vous consultez de partout : bureau, téléphone, autre pays. Si Internet est coupé, rien n'est perdu. Idéal pour les entreprises avec plusieurs sites, chantiers ou villes.</p>`},
 {n:'Gestion de Bloc',t:"Votre fabrique de blocs pilotée depuis votre téléphone.",e:'🧱',a:'#c084fc',b:'#6d28d9',c:'Fabrique de blocs',
  d:'Gérez votre fabrique de blocs depuis votre téléphone. Pour les fabriques de blocs ciment, de pavés et de bordures : vous saisissez la production du jour, les ventes et les dépenses ; le stock, les crédits clients et les documents se calculent tout seuls.',
  terms:'Démo gratuite · Sur téléphone · USD / FC · En équipe',
  acts:[['Demander une démonstration gratuite',wam('Bonjour OTC, je souhaite une démonstration de Gestion de Bloc.')]],
  h:'Stock et crédits',s:'Aujourd\'hui',rows:[['Blocs de 15','Produits : 1 200','8 450'],['Blocs de 20','Produits : 650','3 120'],['Ciment','Sacs en stock','214'],['Crédits clients','3 à relancer','<span class="al">1 340 $</span>']],
  f:[['Stock en direct','Pour chaque modèle, avec alerte de stock bas.'],['Ventes à crédit suivies','Le reste à payer de chaque client.'],['Factures, reçus et bons de livraison','Générés automatiquement.'],['Dépenses justifiées','Avec la photo de la facture du fournisseur.'],['Blocs, pavés et bordures','Catalogue de 21 modèles inclus.'],['Dollars ou francs congolais','En équipe et sans installation.']],
  x:`<p><b>Comment ça marche :</b> vous saisissez production, ventes, dépenses → tout se calcule automatiquement (stock, crédits, documents) → vous suivez de partout : bureau, téléphone, autre pays.</p><p>Vous savez chaque soir combien de blocs il vous reste et qui vous doit de l'argent. Vous suivez tout depuis votre bureau, votre téléphone ou un autre pays, et votre équipe travaille sur les mêmes données. Chaque bloc fabriqué, vendu et payé, enfin compté.</p>`}
];

// ---------- Ce que nous faisons · services rows, each in its world colour ----------
const RW=[['video','var(--video)','var(--video-t)'],['alarmes','var(--alarme)','var(--alarme-t)'],['perimetre','var(--perim)','var(--perim-t)'],['acces','var(--acces)','var(--acces-t)'],['reseaux','var(--reseau)','var(--reseau-t)'],['tel','var(--voix)','var(--voix-t)'],['gps','var(--gps)','var(--gps-t)'],['elec','var(--sat)','var(--sat-t)']];
$('rows').innerHTML=S.map(([t,d,e],i)=>{const[k,c,tt]=RW[i];return `<div id="${RID[i]}" class="row rv${k==='elec'?' sat':''}" style="--wc:${c};--wt:${tt}"><span class="ri">${OTC_IC[k]}</span><h3>${t}</h3><div class="d"><p>${d}</p><span class="eq">${e}</span><details class="acc sm"><summary>En savoir plus</summary><div class="dd"><p>${SM[i][0]}</p>${SM[i][1].length?`<ul>${SM[i][1].map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div></details></div>${PH[i]?`<div class="th" style="--nw:${PH[i].w}px"><img src="${PH[i].s}" loading="lazy" width="${PH[i].w}" height="${PH[i].h}" alt="${PH[i].a}" decoding="async"></div>`:'<div class="th"></div>'}</div>`}).join('');

// ---------- Logiciels: one band per product, in its app-icon colour ----------
// band colours are deeper shades of each app icon, so white text passes AA
const PB=['#1D4ED8','#047857','#BE123C','#9A3412','#6D28D9'],PID=['p-haysight','p-gestionsoins','p-medigest','p-kazi','p-bloc'];
const tile=(p,cls='')=>`<i class="appi ${cls}" style="--a:${p.a};--b:${p.b}" aria-hidden="true"><span>${p.e}</span></i>`;
$('plist').innerHTML=P.map((p,i)=>`<li><a href="#${PID[i]}">${tile(p,'xs')}${p.n}</a></li>`).join('');
$('prods').innerHTML=P.map((p,i)=>`<section class="band col prod" id="${PID[i]}" style="--bg:${PB[i]}"><div class="wrap g12">
<div class="pl"><div class="who">${tile(p,'lg')}<span data-split><b>${p.n}</b><span>${p.c}</span></span></div><h2>${p.t}</h2><p>${p.d}</p><p class="terms">${p.terms}</p>
<div class="acts">${p.acts.map(([t,u],k)=>`<a class="btn${k?' ol':''}" href="${u}"${u[0]==='#'?'':' target="_blank" rel="noopener"'}>${t.replace(/^⬇\s*/,'')}</a>`).join('')}</div>${p.note?`<small class="note">${p.note}</small>`:''}</div>
<div class="pr"><div class="win"><div class="top"><span>${tile(p,'xs')}${p.n} · ${p.c}</span><span class="tag">Données d'exemple</span></div><div class="h" data-split><b>${p.h}</b><span>${p.s}</span></div><table>${p.rows.map(([a,b,c])=>`<tr><td>${a}${b?`<small>${b}</small>`:''}</td><td>${c}</td></tr>`).join('')}</table></div></div>
<div class="feat"><details class="acc"><summary>Ce que ${p.n} fait pour vous (${p.f.length})</summary><div class="dd"><dl class="fl2">${p.f.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${(p.x||'').replace(/more-d/g,'acc')}</div></details></div>
</div></section>`).join('');

// ---------- Réalisations: other projects. Place and year show only once filled in. ----------
// To add a client logo later: CLIENT_LOGOS=[['Nom du client','assets/images/client-x.svg'],…] (only with the client's agreement)
const CLIENT_LOGOS=[];
const REFS=[['Centre de supervision vidéo, mur d\'écrans','Bureaux','',''],['Internet satellite Starlink sur mât','Logistique','',''],['Caméras extérieures Hikvision sur façade','Entreprise','',''],['Vidéosurveillance des guichets et des accès','Banque','',''],['Centrale d\'alarme incendie, mise en service','Entreprise','',''],['Traceurs GPS sur camions de chantier','Transport','',''],['Vidéosurveillance magasin, réserves et parking','Commerce','','']];
const hasL=REFS.some(r=>r[2]),hasY=REFS.some(r=>r[3]);
document.querySelector('#references .c-lieu').hidden=!hasL;document.querySelector('#references .c-an').hidden=!hasY;
$('refs').innerHTML=REFS.map(([a,b,l,y])=>`<tr><td>${a}</td><td><span class="sec">${OTC_IC['s_'+b]||''}${b}</span></td>${hasL?`<td>${l}</td>`:''}${hasY?`<td>${y}</td>`:''}</tr>`).join('');
if(CLIENT_LOGOS.length){$('logos').hidden=false;$('logos').innerHTML=CLIENT_LOGOS.map(([n,s])=>`<span class="lgo"><img src="${s}" alt="${n}"></span>`).join('')}

// form: software tiles appear when "Logiciel OTC" is ticked
$('q-swt').innerHTML=P.map((p,i)=>`<label class="swc"><input type="checkbox" name="swl" value="${p.n}">${tile(p)}<span><b>${p.n}</b><small>${p.c}</small></span></label>`).join('')+`<label class="swc"><input type="checkbox" name="swl" value="Logiciel sur mesure">${tile({e:'🛠️',a:'#5b6472',b:'#2b313b'})}<span><b>Sur mesure</b><small>Votre logiciel</small></span></label>`;
const syncQ=()=>{$('q-swp').hidden=!$('q-sw').checked;$('q-othw').hidden=!$('q-oth').checked};
$('q-sw').addEventListener('change',syncQ);$('q-oth').addEventListener('change',syncQ);
document.querySelectorAll('[href="#contact"][data-sw]').forEach(a=>a.addEventListener('click',()=>{$('q-sw').checked=true;syncQ()}));
// builds the WhatsApp message; the form itself submits to wa.me with ?text=
$('quote').addEventListener('submit',e=>{const v=id=>$(id).value.trim();const ck=n=>[...document.querySelectorAll(`#quote input[name=${n}]:checked`)].map(x=>x.value);
 const svc=ck('svc'),sw=ck('swl');
 const msg=['Bonjour OTC, je souhaite un devis.','Nom : '+v('q-name'),v('q-co')&&'Entreprise : '+v('q-co'),v('q-tel')&&'Téléphone : '+v('q-tel'),v('q-mail')&&'E-mail : '+v('q-mail'),'Recontact : '+v('q-pref'),
  'Besoin : '+(svc.length?svc.join(', '):'à préciser'),sw.length&&'Logiciel : '+sw.join(', '),$('q-oth').checked&&v('q-other')&&'Autre : '+v('q-other'),
  'Intervention : '+v('q-type'),'Délai : '+v('q-delai'),'Lieu : '+v('q-ville')+(v('q-adr')?', '+v('q-adr'):''),v('q-msg')].filter(Boolean).join('\n');
 const msgT=OTC_trLines(msg);$('q-text').value=msgT;
 {const dis=[...document.querySelectorAll('#quote input[type=checkbox]')].filter(x=>!x.disabled);dis.forEach(x=>x.disabled=true);setTimeout(()=>dis.forEach(x=>x.disabled=false),0)}
 const url='https://wa.me/243992162000?text='+encodeURIComponent(msgT);
 const o=$('out');o.textContent='';const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.className='tl';a.textContent='Si WhatsApp ne s\'ouvre pas, cliquez ici →';const m=document.createElement('span');m.textContent='Merci, votre demande est prête ! Un conseiller OTC étudie votre besoin et vous recontacte très prochainement. ';o.append(m,a,mailA('Demande de devis',msgT));});
// e-mail fallback (no server needed): opens the visitor's mail app with the same message
function mailA(subj,body){const a=document.createElement('a');a.className='tl mfb';a.href='mailto:info@otc-rdc.com?subject='+encodeURIComponent(OTC_trLines(subj))+'&body='+encodeURIComponent(body);a.textContent=OTC_trLines('Ou envoyez-la par e-mail →');return a}
// formations: pre-registration sent on WhatsApp
$('pre').addEventListener('submit',()=>{const v=id=>$(id).value.trim();const d=[...document.querySelectorAll('#pre input[name=fdom]:checked')].map(x=>x.value);
 const o=$('fout');if(!v('f-nom')||!v('f-tel')||!d.length){o.textContent='Indiquez votre nom, votre téléphone et au moins une formation.';return}
 const msg=['Bonjour OTC, je souhaite me pré-inscrire aux formations.','Nom : '+v('f-nom'),'Téléphone : '+v('f-tel'),v('f-mail')&&'E-mail : '+v('f-mail'),v('f-ville')&&'Ville : '+v('f-ville'),'Profil : '+v('f-prof'),'Format : '+v('f-fmt'),'Formations : '+d.join(', ')].filter(Boolean).join('\n');
 const u='https://wa.me/243992162000?text='+encodeURIComponent(OTC_trLines(msg));window.open(u,'_blank','noopener');
 o.textContent='';const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.className='tl';a.textContent='Si WhatsApp ne s\'ouvre pas, cliquez ici →';o.append(a,mailA('Pré-inscription aux formations',OTC_trLines(msg)));});

// ---------- header: sections menu, mobile menu, border after scrolling ----------
{const b=document.querySelector('.secb'),p=$('secp'),w=b.parentElement;
 const close=()=>{p.hidden=true;b.setAttribute('aria-expanded','false')};
 b.addEventListener('click',()=>{const o=p.hidden;p.hidden=!o;b.setAttribute('aria-expanded',String(o))});
 document.addEventListener('click',e=>{if(!w.contains(e.target)&&innerWidth>1100)close()});
 w.addEventListener('keydown',e=>{if(e.key==='Escape'){close();b.focus()}});
 p.addEventListener('click',e=>{if(e.target.closest('a')&&innerWidth>1100)close()});
 // full-screen menu sheet: body scroll locked, focus trapped, closes with X, Esc or a link
 const m=$('msheet'),mb=$('mb');let last=null;
 const foc=()=>[...m.querySelectorAll('a[href],button,select')].filter(e=>e.offsetParent!==null);
 const setM=o=>{if(o===!m.hidden)return;mb.setAttribute('aria-expanded',String(o));
  if(o){last=document.activeElement;m.hidden=false;document.documentElement.classList.add('mlock');window.OTC_lenis&&OTC_lenis.stop();
m.querySelectorAll('.mbig a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.v===document.documentElement.dataset.view));
   requestAnimationFrame(()=>{m.classList.add('open');$('mx').focus()})}
  else{m.classList.remove('open');document.documentElement.classList.remove('mlock');window.OTC_lenis&&OTC_lenis.start();setTimeout(()=>{if(!m.classList.contains('open'))m.hidden=true},matchMedia('(prefers-reduced-motion: reduce)').matches?0:300);(last&&last.isConnected?last:mb).focus({preventScroll:true})}};
 mb.addEventListener('click',()=>setM(true));$('mx').addEventListener('click',()=>setM(false));
 m.querySelectorAll('.mbig a').forEach(a=>{const h=a.getAttribute('href').slice(1);if(['accueil','experience','logiciels'].includes(h))a.dataset.v=h});
 m.addEventListener('click',e=>{if(e.target.closest('a'))setM(false)});
 m.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();setM(false)}else if(e.key==='Tab'){const f=foc(),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 addEventListener('resize',()=>{if(innerWidth>1100&&!m.hidden)setM(false)});
 const h=document.querySelector('header.top'),u=()=>h.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',u,{passive:true});u();}

// ---------- tabs (Ce que nous faisons) ----------
const TABS=[...document.querySelectorAll('#faire [role=tab]')];
const openTab=t=>{TABS.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;$(x.getAttribute('aria-controls')).hidden=!on});
 $(t.getAttribute('aria-controls')).querySelectorAll('.rv:not(.in)').forEach(e=>e.classList.add('in'))};
TABS.forEach((t,i)=>{t.addEventListener('click',()=>openTab(t));t.addEventListener('keydown',e=>{let k=null;if(e.key==='ArrowRight')k=(i+1)%TABS.length;else if(e.key==='ArrowLeft')k=(i-1+TABS.length)%TABS.length;else if(e.key==='Home')k=0;else if(e.key==='End')k=TABS.length-1;if(k!=null){e.preventDefault();openTab(TABS[k]);TABS[k].focus()}})});
// deep links into a hidden tab panel (#materiel, #svc-gps…) open that tab first
window.OTC_reveal=el=>{const p=el&&el.closest&&el.closest('[role=tabpanel]');if(p&&p.hidden){const t=TABS.find(x=>x.getAttribute('aria-controls')===p.id);t&&openTab(t)}};

// ---------- reveal on scroll ----------
{const els=[...document.querySelectorAll('.rv')];
 if(RM.matches||!('IntersectionObserver' in window))els.forEach(e=>e.classList.add('in'));
 else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));window.OTC_rvObserve=e=>io.observe(e)}}
}


// ---------------------------------------------------------------
// VUES (onglets). Accueil, Expérience OTC and Logiciels are three views of
// one page, switched by the address hash: #accueil, #experience, #logiciels,
// or the id of any section inside a view (#contact, #kit, #svc-video…).
// The back button works; each view keeps its own scroll position.
// Expérience loads its own script (assets/js/exp.js?v=20261220) the first time it is opened.
// ---------------------------------------------------------------
(()=>{
const VIEWS=['accueil','experience','logiciels'],$=id=>document.getElementById(id);
const vEl=v=>$('v-'+v);let cur=null;const saved={};let clicked=false,moved=false;['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>moved=true,{passive:true}));
if('scrollRestoration' in history)history.scrollRestoration='manual';
const RMq=matchMedia('(prefers-reduced-motion: reduce)');
let expLoaded=false;
const loadExp=()=>{if(expLoaded)return;expLoaded=true;const s=document.createElement('script');s.src=window.OTC_EXP_URL||'assets/js/exp.js?v=20261220';document.body.appendChild(s)};
window.OTC_view=()=>cur;
const show=v=>{if(v===cur)return false;if(cur)saved[cur]=scrollY;
 VIEWS.forEach(k=>{const e=vEl(k);if(e)e.hidden=k!==v});cur=v;document.documentElement.dataset.view=v;
 document.querySelectorAll('header nav a.tab').forEach(a=>{if(a.dataset.tab===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(v==='experience')loadExp();
 dispatchEvent(new Event('otc:view'));requestAnimationFrame(()=>dispatchEvent(new Event('resize')));return true};
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));let v=cur||'accueil',t=null;
 if(!h||h==='top')v='accueil';else if(VIEWS.includes(h))v=h;else{const el=$(h);if(el){const w=el.closest('.view');if(w)v=w.dataset.view;t=el}}
 if(t&&window.OTC_reveal)OTC_reveal(t);
 const changed=show(v);
 const I={behavior:changed?'instant':'auto'};
 const go=()=>{if(t)t.scrollIntoView({block:'start',...I});else if(!clicked&&saved[v]!=null&&changed)scrollTo({top:saved[v],behavior:'instant'});else if(changed||VIEWS.includes(h)||!h)scrollTo({top:0,...I});clicked=false;
  // late layout (fonts, the Expérience script building its cards) can move the target: settle once more unless the reader has scrolled
  if(t&&changed){moved=false;setTimeout(()=>{if(!moved&&Math.abs(t.getBoundingClientRect().top-(parseFloat(getComputedStyle(t).scrollMarginTop)||0))>8)t.scrollIntoView({block:'start',behavior:'instant'})},700)}};
 if(changed)requestAnimationFrame(go);else go();
 // focus the view's first heading after a tab change, for keyboard and screen-reader users
 if(changed&&!t&&clicked!==null){const hd=vEl(v).querySelector('h1,h2');if(hd&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('header')){hd.setAttribute('tabindex','-1');hd.focus({preventScroll:true})}}};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;clicked=true;
 const m=$('menu');if(m&&m.classList.contains('open')&&a.closest('#menu')){const b=$('mb');b&&b.click()}
 if(a.getAttribute('href')===location.hash){e.preventDefault();clicked=true;route()}},true);
addEventListener('hashchange',route);
route();


// ---------- action bar: compact, bottom-right; hidden over the hero and over any CTA area (data-noabar) ----------
const bar=document.createElement('nav');bar.className='abar';bar.setAttribute('aria-label','Actions rapides');
bar.innerHTML=`<a href="#contact">Devis</a><a class="wa" href="https://wa.me/243992162000" target="_blank" rel="noopener" aria-label="WhatsApp">${OTC_IC.wa}</a>`;
document.body.appendChild(bar);
const vis=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.height>0&&r.bottom>0&&r.top<innerHeight};
let tick=0;const onScroll=()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;
 const hero=$('top');const heroOn=cur==='accueil'&&hero&&hero.getBoundingClientRect().bottom>innerHeight*.25;
 const cta=[...document.querySelectorAll('[data-noabar]')].some(vis);
 bar.classList.toggle('off',!!(heroOn||cta))})};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);addEventListener('otc:view',onScroll);onScroll();

// ---------- service worlds (Accueil hero) ----------
// Autoplay, 5.5 s per world, looping. It pauses only when the browser tab is hidden, while a finger
// drags/swipes (resumes 6 s later), with prefers-reduced-motion, or with the small pause button (WCAG 2.2.2).
// Transitions are choreographed with GSAP + SplitText once the motion layer has loaded (window.gsap);
// before that, or without it, a plain cross-fade is used.
const sw=$('top');if(!sw)return;
const S=[...sw.querySelectorAll('.s')],N=S.length,cnt=$('swc'),nm=$('swn'),pp=$('swpp'),SEG=[...sw.querySelectorAll('.segs b')];
let i=0,t0=performance.now(),paused=RMq.matches,drag=false,resumeAt=0,el=0;const DUR=5500;
const L=(s,...a)=>window.OTC_t?OTC_t(s,...a):s;
const load=x=>x.querySelectorAll('img[data-src]').forEach(im=>{if(im.dataset.srcset)im.srcset=im.dataset.srcset;im.src=im.dataset.src;im.removeAttribute('data-src');im.removeAttribute('data-srcset')});
// giant word: one line across the full content width (fit-text). Short words are capped in height and
// spread with letter-spacing so they still span the band. Never cropped, never wrapped.
// giant word: top-left, aligned with the headline column, tight tracking, natural kerning, one line.
// Fixed fluid size clamp(72px,12vw,200px); a long word is set smaller so it fits — never spaced out.
const fitW=()=>{const meas=document.createElement('span');meas.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:400 100px/1 "Instrument Serif",serif;letter-spacing:-.03em;font-kerning:normal;font-feature-settings:"kern";left:-9999px;top:0';document.body.appendChild(meas);
 const vw=document.documentElement.clientWidth,base=Math.min(200,Math.max(72,vw*.12)),mob=innerWidth<=900,cap=mob?Math.max(64,innerHeight*.13):sw.clientHeight*.25;
 const ref=(S[i]||S[0]).querySelector('.wdb'),rc=getComputedStyle(ref),box=ref.clientWidth-parseFloat(rc.paddingLeft)-parseFloat(rc.paddingRight);if(box<=0){meas.remove();return}
 S.forEach(s=>{const w=s.querySelector('.wd');if(!w)return;meas.textContent=w.textContent.trim();const k=meas.getBoundingClientRect().width;
  const fs=Math.min(base,cap,box/k*100*.98);w.style.setProperty('--fs',fs.toFixed(1)+'px')});
 meas.remove()};
// the photo may rise into the bottom of the word (at most ~18 % of the letters), but never over the first or last letter
const peacock=s=>{if(!s)return;const ph=s.querySelector('.ph');if(ph)ph.style.removeProperty('--rise')};
const fx=document.createElement('div');fx.className='fx';fx.setAttribute('aria-hidden','true');sw.prepend(fx);
const G=()=>window.gsap&&window.SplitText&&!RMq.matches?window.gsap:null;
let splits=[];const unsplit=()=>{splits.forEach(x=>{try{x.revert()}catch(e){}});splits=[]};
// one 900 ms transition: the old slide leaves in the first 300 ms (then visibility:hidden), the colour wipes,
// the new word, photo and headline arrive. Never an empty frame, never two texts at once.
let tl=null;
const enter=(s,prev)=>{const g=G();if(!g)return;sw.classList.add('gs');
 if(tl){tl.progress(1).kill();tl=null}unsplit();
 S.forEach(x=>{if(x!==s&&x!==prev){x.classList.remove('out');g.set(x,{autoAlpha:0})}});
 const pc=prev?prev.querySelectorAll('.wd,.tx,.ph'):[];
 tl=g.timeline({defaults:{overwrite:'auto'},onComplete:()=>{unsplit();if(prev){prev.classList.remove('out');g.set(prev,{autoAlpha:0});g.set(pc,{clearProps:'transform,opacity,visibility'})}sw.style.setProperty('--c',s.dataset.c);g.set(fx,{clipPath:'inset(0 0 0 100%)'});tl=null}});
 if(prev){prev.classList.add('out');g.set(prev,{autoAlpha:1});tl.to(pc,{y:-18,autoAlpha:0,duration:.28,ease:'power2.in'},0).set(prev,{autoAlpha:0},.3)}
 g.set(s,{autoAlpha:0});fx.style.background=s.dataset.c;tl.fromTo([fx,s],{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',duration:.42,ease:'power2.inOut',immediateRender:false},0).set(s,{clearProps:'clipPath'},.43);
 const ntx=s.querySelector('.tx');g.set(ntx,{autoAlpha:0});tl.set(s,{autoAlpha:1},.02).set(ntx,{autoAlpha:1},.3);
 const wd=s.querySelector('.wd');if(wd)tl.fromTo(wd,{clipPath:'inset(-20% 100% -20% 0%)',y:14},{clipPath:'inset(-20% 0% -20% 0%)',y:0,duration:.55,ease:'power3.out',clearProps:'clipPath,transform'},.22);
 const ph=s.querySelector('.ph img');if(ph)tl.fromTo(ph,{scale:.92,autoAlpha:0},{scale:1,autoAlpha:1,duration:.6,ease:'power3.out'},.12);
 const h=s.querySelector('h2');if(h){const sp=SplitText.create(h,{type:'lines',mask:'lines'});splits.push(sp);tl.from(sp.lines,{yPercent:105,duration:.5,ease:'power3.out',stagger:.08},.32)}
 tl.fromTo(s.querySelectorAll('.tx .lab,.tx .ln,.tx .acts'),{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.4,ease:'power2.out',stagger:.05},.36)};
const apply=n=>{const prev=S[i];const was=i;i=(n+N)%N;S.forEach((s,k)=>{const on=k===i;s.classList.toggle('on',on);s.setAttribute('aria-hidden',on?'false':'true');s.inert=!on});
 const s=S[i];if(!G()){sw.style.setProperty('--c',s.dataset.c);sw.classList.remove('gs');S.forEach(x=>{x.style.opacity='';x.style.visibility=''})}sw.style.setProperty('--w',s.dataset.w);sw.dataset.ink=s.dataset.ink;
 cnt.textContent=String(i+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');nm.textContent=s.querySelector('.lab b').textContent;
 load(S[i]);load(S[(i+1)%N]);S.forEach((x,k)=>{const v=x.querySelector('.hbg video');if(v){if(k===i&&!RMq.matches)v.play().catch(()=>{});else v.pause()}});el=0;t0=performance.now();if(was!==i)enter(s,prev);requestAnimationFrame(()=>peacock(s))};
const setPP=()=>{pp.setAttribute('aria-label',L(paused?'Lecture':'Pause'));pp.innerHTML=paused?OTC_IC.play:OTC_IC.pause;sw.classList.toggle('paused',paused)};
const loop=now=>{requestAnimationFrame(loop);const run=!paused&&!drag&&!document.hidden&&now>=resumeAt;
 if(run)el+=now-t0;t0=now;const p=Math.min(1,el/DUR);SEG.forEach((b,k)=>{b.style.transform=`scaleX(${k<i?1:k===i?p:0})`});if(el>=DUR)apply(i+1)};
document.fonts&&document.fonts.ready.then(fitW);fitW();apply(0);
// once the page has loaded, fetch the other worlds' photos in the background (no empty photo when a world arrives)
{const all=()=>(window.requestIdleCallback||setTimeout)(()=>S.forEach(load),{timeout:3000});document.readyState==='complete'?all():addEventListener('load',all,{once:true})}
setPP();requestAnimationFrame(loop);addEventListener('resize',fitW);
pp.addEventListener('click',()=>{paused=!paused;resumeAt=0;setPP()});
RMq.addEventListener&&RMq.addEventListener('change',()=>{paused=RMq.matches;setPP()});
addEventListener('keydown',e=>{if(!vis(sw)||e.altKey||e.ctrlKey||e.metaKey)return;const a=document.activeElement;if(a&&(/INPUT|SELECT|TEXTAREA/.test(a.tagName)||a.isContentEditable||a.closest('#dsvg')))return;
 if(e.key==='ArrowRight'){apply(i+1);e.preventDefault()}else if(e.key==='ArrowLeft'){apply(i-1);e.preventDefault()}});
// touch: swipe changes world; any drag pauses and autoplay resumes 6 s after the finger lifts
let sx=null,sy=0;sw.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('a,button'))return;sx=e.clientX;sy=e.clientY;drag=true},{passive:true});
const up=e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;drag=false;resumeAt=performance.now()+6000;if(e.type==='pointerup'&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)apply(i+(dx<0?1:-1))};
sw.addEventListener('pointerup',up,{passive:true});sw.addEventListener('pointercancel',up,{passive:true});
// slight parallax on mouse move (photo and giant word move in opposite directions)
let qx=null;sw.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const g=G();if(!g)return;
 if(!qx){qx=[...S].map(s=>[s.querySelector('.ph'),s.querySelector('.wd')]).map(([a,b])=>[a&&g.quickTo(a,'x',{duration:.8,ease:'power3'}),a&&g.quickTo(a,'y',{duration:.8,ease:'power3'}),null])}
 const r=sw.getBoundingClientRect(),mx=(e.clientX-r.left)/r.width-.5,my=(e.clientY-r.top)/r.height-.5;const q=qx[i];q[0]&&q[0](mx*14);q[1]&&q[1](my*10)});
addEventListener('otc-lang',()=>{unsplit();setTimeout(fitW,50);setPP();nm.textContent=S[i].querySelector('.lab b').textContent});
})();

// ---------------------------------------------------------------
// Round 16: lazy modules, video-ready components, marquee, text mask.
// MEDIA (see VIDEO.md): window.OTC_MEDIA lists OTC's own footage once it exists.
//   video:{ 'en-action':{mp4:'assets/media/en-action.mp4',webm:'assets/media/en-action.webm'}, 'hero-video':{…} … }
//   seq:  { 'pose-camera':{path:'assets/media/seq/pose-camera/',count:120,ext:'webp',w:1280,h:1706} }
// Until then every slot shows its real photo (the poster) and nothing is requested.
// ---------------------------------------------------------------
(()=>{
const $=id=>document.getElementById(id),RM=matchMedia('(prefers-reduced-motion: reduce)');
const M=window.OTC_MEDIA=window.OTC_MEDIA||{video:{},seq:{}};
const lazyJS=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.body.appendChild(s)});
window.OTC_lazyJS=lazyJS;
// view setups registered before the motion layer arrives are queued here
window.OTC_motion=window.OTC_motion||{q:[],add(v,f){this.q.push([v,f])},refresh(){}};
const idle=f=>('requestIdleCallback' in window)?requestIdleCallback(f,{timeout:2500}):setTimeout(f,1200);
// motion layer (GSAP, ScrollTrigger, SplitText, Lenis): after load, never with reduced motion
if(!RM.matches){let ld=false;const load=()=>{if(ld)return;ld=true;idle(()=>lazyJS('assets/js/motion.js?v=20261220'))};
 // desktop: right after load. Phones: on the first scroll or touch (or after 6 s), so the first paint stays light
 const desk=matchMedia('(min-width:1025px) and (pointer:fine)').matches;
 const go=()=>{if(desk)return load();['scroll','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,load,{once:true,passive:true}));setTimeout(load,6000)};
 document.readyState==='complete'?go():addEventListener('load',go)}
// layered site overview: loaded when one of its bands comes near
{const roots=[...document.querySelectorAll('[data-lyr]')];let done=false;
 const io=new IntersectionObserver(es=>{if(done||!es.some(e=>e.isIntersecting))return;done=true;io.disconnect();lazyJS('assets/js/layers.js?v=20261220')},{rootMargin:'900px 0px'});
 roots.forEach(r=>io.observe(r))}

// ---------- background video: muted, looping, inline, poster first, loaded only near the viewport ----------
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');if(!v)return;if(e.isIntersecting&&!e.target.closest('.s:not(.on)')){v.play().catch(()=>{})}else v.pause()}),{rootMargin:'200px 0px'});
const mountVideo=el=>{const m=M.video&&M.video[el.dataset.bgv];if(!m||el.dataset.on)return;el.dataset.on=1;
 const save=navigator.connection&&navigator.connection.saveData;if(save)return;
 const im=el.querySelector('img');const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='none';v.setAttribute('aria-hidden','true');
 if(im)v.poster=im.currentSrc||im.src;
 if(m.webm){const s=document.createElement('source');s.src=m.webm;s.type='video/webm';v.appendChild(s)}
 if(m.mp4){const s=document.createElement('source');s.src=m.mp4;s.type='video/mp4';v.appendChild(s)}
 v.addEventListener('playing',()=>el.classList.add('playing'));el.appendChild(v);
 if(RM.matches)return;v.autoplay=true;vio.observe(el)};
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);mountVideo(e.target)}}),{rootMargin:'400px 0px'});
 document.querySelectorAll('[data-bgv]').forEach(el=>io.observe(el))}

// ---------- scroll-scrubbed image sequence (canvas). Uses ScrollTrigger when the motion layer is there ----------
const mountSeq=el=>{const m=M.seq&&M.seq[el.dataset.seq];if(!m||el.dataset.on)return;el.dataset.on=1;
 const cv=el.querySelector('canvas'),cx=cv.getContext('2d'),N=m.count,F=new Array(N);let last=-1,want=0;
 cv.width=m.w;cv.height=m.h;
 const url=i=>m.path+String(i+1).padStart(m.pad||4,'0')+'.'+(m.ext||'webp');
 const draw=i=>{const im=F[i];if(!im||!im.complete||!im.naturalWidth)return false;cx.drawImage(im,0,0,cv.width,cv.height);last=i;el.classList.add('ready');return true};
 const load=i=>{if(F[i])return F[i];const im=new Image();im.decoding='async';im.src=url(i);im.onload=()=>{if(i===want)draw(i)};return F[i]=im};
 // first frame, then the rest in the background (every 4th first, so scrubbing is smooth early)
 load(0);const order=[];for(let s=4;s>=1;s=s>>1)for(let i=0;i<N;i+=s)if(!order.includes(i))order.push(i);
 let k=0;const pump=()=>{const end=Math.min(order.length,k+6);for(;k<end;k++)load(order[k]);if(k<order.length)idle(pump)};idle(pump);
 const set=p=>{want=Math.max(0,Math.min(N-1,Math.round(p*(N-1))));if(want===last)return;if(!draw(want)){for(let d=1;d<N;d++){if(draw(want-d)||draw(want+d))break}}};
 if(RM.matches){set(0);return}
 const own=()=>{const r=el.getBoundingClientRect();set(1-(r.bottom)/(innerHeight+r.height))};
 if(window.gsap&&window.ScrollTrigger){ScrollTrigger.create({trigger:el,start:'top bottom',end:'bottom top',scrub:true,onUpdate:s=>set(s.progress)})}
 else{addEventListener('scroll',own,{passive:true});own()}};
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);mountSeq(e.target)}}),{rootMargin:'600px 0px'});
 document.querySelectorAll('[data-seq]').forEach(el=>io.observe(el))}

// ---------- brand marquee: pause button (moving content must be pausable) ----------
{const mq=$('mq'),b=mq&&mq.querySelector('.mq-pp');if(b){const L=(s)=>window.OTC_t?OTC_t(s):s;
 const set=p=>{mq.classList.toggle('paused',p);b.innerHTML=p?OTC_IC.play:OTC_IC.pause;b.setAttribute('aria-label',L(p?'Lecture':'Pause'))};
 b.addEventListener('click',()=>set(!mq.classList.contains('paused')));
 mq.addEventListener('focusin',()=>mq.classList.add('paused'));mq.addEventListener('focusout',e=>{if(!mq.contains(e.relatedTarget)&&b.getAttribute('aria-label')!==L('Lecture'))mq.classList.remove('paused')})}}

// ---------- text mask: the giant word always fits the band width, in every language ----------
{const w=document.querySelector('#securite .tm-w');if(w){const fit=()=>{const pe=w.parentElement,pc=getComputedStyle(pe),box=pe.clientWidth-parseFloat(pc.paddingLeft)-parseFloat(pc.paddingRight);const sp=document.createElement('span');sp.textContent=w.textContent;sp.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:400 100px/1 "Instrument Serif",serif;letter-spacing:-.03em';document.body.appendChild(sp);const k=sp.getBoundingClientRect().width;sp.remove();w.style.setProperty('--tfs',Math.min(box/k*100*.96,innerHeight*.5)+'px')};
 fit();document.fonts&&document.fonts.ready.then(fit);addEventListener('resize',fit);addEventListener('otc-lang',()=>setTimeout(fit,60));addEventListener('otc:view',()=>setTimeout(fit,30))}}
})();

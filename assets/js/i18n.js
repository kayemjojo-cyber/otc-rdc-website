

// ---------------------------------------------------------------
// LANGUES · runtime. The texts live in window.OTC_I18N (one key per
// string, one value per language). French is the source; the page is
// written in French and translated in place, without reload.
// ---------------------------------------------------------------
(()=>{
// The translations file (i18n.js, next to index.html) is loaded only when a visitor picks
// another language: French visitors never download it.
const LANGS=['fr','en','sw','zh','pt'],HL={fr:'fr',en:'en',sw:'sw',zh:'zh-Hans',pt:'pt'};
const norm=s=>String(s).replace(/\s+/g,' ').trim();
const idx=new Map(),pats=[];let built=false,loading=null;
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const build=()=>{if(built||!window.OTC_I18N)return;built=true;const D=window.OTC_I18N;for(const k in D){const e=D[k],f=norm(e.fr);idx.set(f,e);
 if(/\{\d\}/.test(f)){const order=[];const re=esc(f).replace(/\\\{(\d)\\\}/g,(m,i)=>{order.push(+i);return '([\\s\\S]+?)'});pats.push({re:new RegExp('^'+re+'$'),order,e})}}};
const dict=()=>{build();if(built)return Promise.resolve();if(!loading)loading=new Promise(r=>{const sc=document.createElement('script');sc.src=window.OTC_I18N_URL||'assets/translations-i18n.js?v=20261220';sc.onload=()=>{build();r()};sc.onerror=()=>{built=true;r()};document.head.appendChild(sc)});return loading};
let cur='fr';
const pick=(e)=>e[cur]||e.fr;
// translate one French string (exact, then templates with {0}, {1}…; captured parts are translated too)
const tr=s=>{if(cur==='fr')return s;const n=norm(s);if(!n)return s;const e=idx.get(n);if(e)return pick(e);
 for(const p of pats){const m=n.match(p.re);if(m){const v=[];p.order.forEach((i,j)=>v[i]=m[j+1]);return pick(p.e).replace(/\{(\d)\}/g,(x,i)=>trl(v[+i]))}}return s};
const trl=v=>{const t=tr(v);return t!==v||!/, /.test(v)?t:v.split(', ').map(tr).join(', ')};
window.OTC_trLines=t=>cur==='fr'?t:String(t).split('\n').map(l=>l.trim()?(/^[-•]\s/.test(l)?l.slice(0,2)+tr(l.slice(2)):tr(l)):l).join('\n');
// L('Texte {0}', a) for scripts: translated template with values
window.OTC_t=(s,...a)=>{let t=cur==='fr'?s:(()=>{const e=idx.get(norm(s));return e?pick(e):tr(s)})();return t.replace(/\{(\d)\}/g,(x,i)=>a[+i]??x)};
window.OTC_lang=()=>cur;
const INL=new Set(['B','STRONG','I','EM','SMALL','SPAN','BR','SUP','SUB','ABBR','U','MARK','TIME','Q','S']);
const SKIP=new Set(['SCRIPT','STYLE','CANVAS','TEXTAREA','CODE','NOSCRIPT','svg','SVG','IFRAME']);
const ATTR=['alt','aria-label','placeholder','title'];
const O=new WeakMap(),TN=new WeakMap(),AO=new WeakMap();
const noi=el=>el.closest&&el.closest('[data-noi18n],.appi,.hud,.ids,#clock,#ksum,#kst,#hq-sv,#anlab,#kov');
const isUnit=el=>{if(!el.firstChild)return false;let txt=false;
 if(el.hasAttribute('data-split'))return false;for(const d of el.querySelectorAll('*')){if(!INL.has(d.tagName)||d.id||d.classList.contains('appi'))return false}
 return /[A-Za-zÀ-ÿ]/.test(el.textContent)};
const waTr=href=>{const m=href.match(/^(https:\/\/wa\.me\/\d*\?text=)(.*)$/);if(!m)return href;let t;try{t=decodeURIComponent(m[2])}catch(e){return href}
 return m[1]+encodeURIComponent(t.split('\n').map(l=>l.trim()?(/^[-•]\s/.test(l)?l.slice(0,2)+tr(l.slice(2)):tr(l)):l).join('\n'))};
const doAttrs=el=>{for(const a of ATTR){if(!el.hasAttribute(a))continue;let m=AO.get(el);if(!m){m={};AO.set(el,m)}if(!(a in m))m[a]=el.getAttribute(a);const v=cur==='fr'?m[a]:tr(m[a]);if(el.getAttribute(a)!==v)el.setAttribute(a,v)}
 if(el.tagName==='A'&&/^https:\/\/wa\.me\//.test(el.getAttribute('href')||'')){let m=AO.get(el);if(!m){m={};AO.set(el,m)}if(!('href' in m))m.href=el.getAttribute('href');const v=cur==='fr'?m.href:waTr(m.href);if(el.getAttribute('href')!==v)el.setAttribute('href',v)}};
const walk=(el,col)=>{if(el.nodeType!==1||noi(el))return;if(SKIP.has(el.tagName)){if(el.tagName==='CANVAS'){if(col){for(const a of ATTR)if(el.hasAttribute(a))col.push(el.getAttribute(a))}else doAttrs(el)}return}
 if(!col)doAttrs(el);else for(const a of ATTR)if(el.hasAttribute(a))col.push(el.getAttribute(a));
 if(col&&el.tagName==='A'){const h=el.getAttribute('href')||'';const m=h.match(/^https:\/\/wa\.me\/\d*\?text=(.*)$/);if(m)try{decodeURIComponent(m[1]).split('\n').forEach(l=>{l=l.replace(/^[-•]\s/,'');if(l.trim())col.push(l)})}catch(e){}}
 if(el.tagName==='OPTION'){if(col){col.push(el.textContent);return}if(!O.has(el))O.set(el,el.textContent);const v=cur==='fr'?O.get(el):tr(O.get(el));if(el.textContent!==v)el.textContent=v;return}
 if(isUnit(el)){if(col){col.push(el.innerHTML);return}if(!O.has(el))O.set(el,el.innerHTML);const src=O.get(el),v=cur==='fr'?src:tr(src);if(el.innerHTML!==v)el.innerHTML=v;
  for(const d of el.querySelectorAll('[alt],[aria-label],[title]'))doAttrs(d);return}
 for(const n of [...el.childNodes]){if(n.nodeType===3){if(!/[A-Za-zÀ-ÿ]/.test(n.nodeValue))continue;if(col){col.push(n.nodeValue);continue}
   if(!TN.has(n))TN.set(n,n.nodeValue);const src=TN.get(n),lead=src.match(/^\s*/)[0],tail=src.match(/\s*$/)[0],v=cur==='fr'?src:lead+tr(src)+tail;if(n.nodeValue!==v)n.nodeValue=v}
  else if(n.nodeType===1)walk(n,col)}};
let mo=null;
const run=root=>{mo&&mo.disconnect();walk(root);mo&&(mo.takeRecords(),obs())};
const obs=()=>mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...ATTR,'href']});
mo=new MutationObserver(recs=>{mo.disconnect();const todo=new Set();
 for(const r of recs){if(r.type==='childList'){O.delete(r.target);todo.add(r.target.nodeType===1?r.target:r.target.parentElement)}
  else if(r.type==='characterData'){TN.delete(r.target);O.delete(r.target.parentElement);todo.add(r.target.parentElement)}
  else{const m=AO.get(r.target);if(m)delete m[r.attributeName];todo.add(r.target)}}
 if(cur!=='fr')for(const el of todo){if(el&&el.isConnected){let u=el;while(u.parentElement&&INL.has(u.tagName)&&u.parentElement!==document.body)u=u.parentElement;walk(u.closest('option')||u)}}
 mo.takeRecords();obs()});
const store={get(){try{return localStorage.getItem('otc-lang')}catch(e){return null}},set(v){try{localStorage.setItem('otc-lang',v)}catch(e){}}};
let cjk=false;
const set=(l,save)=>{if(!LANGS.includes(l))l='fr';if(l!=='fr'&&!built){dict().then(()=>set(l,save));return}cur=l;document.documentElement.lang=HL[l];if(save)store.set(l);
 run(document.body);document.querySelectorAll('select.lsel').forEach(s=>{s.value=l});dispatchEvent(new CustomEvent('otc-lang',{detail:l}))};
window.OTC_setLang=l=>set(l,true);
window.OTC_i18nCollect=()=>{const c=[];walk(document.body,c);return [...new Set(c.map(norm))].filter(s=>/[A-Za-zÀ-ÿ]/.test(s))};
// French on a first visit, whatever the browser language; afterwards the visitor's own choice.
const pref=()=>{const s=store.get();return s&&LANGS.includes(s)?s:'fr'};
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('lsel'))set(e.target.value,true)});
const q=new URLSearchParams(location.search).get('lang');
window.OTC_i18nStart=()=>{obs();const l=q&&LANGS.includes(q)?q:pref();if(l!=='fr')set(l,false);else{document.querySelectorAll('select.lsel').forEach(s=>{s.value='fr'})}};
})();


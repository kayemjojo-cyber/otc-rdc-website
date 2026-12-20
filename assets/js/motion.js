// =====================================================================
// OTC motion layer: GSAP 3 + ScrollTrigger + SplitText, and Lenis smooth scroll on desktop.
// Loaded after the page has loaded, never with prefers-reduced-motion (then everything stays static).
// Libraries are self-hosted in assets/vendor/ (see VERSIONS.txt and the licence files there).
// Applied with restraint: H1/H2 line reveals, photo clip-path wipes, the pinned horizontal Réalisations
// gallery, the SÉCURITÉ text mask, the pinned "Pourquoi OTC" sequence. Other modules (hero, layered
// overview, image sequences) use window.gsap when it is there and register view setups with OTC_motion.add().
// =====================================================================
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)');if(RM.matches)return;
const V='3.15.1';
const LIB={gsap:[`gsap@${V}/dist/gsap.min.js`,'assets/vendor/gsap.min.js'],st:[`gsap@${V}/dist/ScrollTrigger.min.js`,'assets/vendor/ScrollTrigger.min.js'],sp:[`gsap@${V}/dist/SplitText.min.js`,'assets/vendor/SplitText.min.js'],lenis:['lenis@1.3.32/dist/lenis.min.js','assets/vendor/lenis.min.js']};
const js=u=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();ko()};document.head.appendChild(s)});
const get=k=>js(LIB[k][1]);
const DESK=matchMedia('(min-width:1025px) and (pointer:fine)');
const reg={};let ready=false,ctx=null,curV=null;const pre=(window.OTC_motion&&window.OTC_motion.q)||[];
window.OTC_motion={add(view,fn){(reg[view]=reg[view]||[]).push(fn);if(ready&&curV===view)build(view,true)},refresh(){ready&&ScrollTrigger.refresh()}};
pre.forEach(([v,f])=>OTC_motion.add(v,f));
const hh=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||76;
const inView=el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};

// ---------- what every view gets ----------
// one-shot reveals use IntersectionObserver: it stays right when bands above change height (late images, content-visibility, pins)
let IOS=[];
const onView=(el,margin,fn)=>{const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();fn()}},{rootMargin:margin});io.observe(el);IOS.push(io)};
const common=(root,gsap,ST)=>{
 IOS.forEach(io=>io.disconnect());IOS=[];
 // headings reveal by lines from a mask (hero excluded: it has its own choreography)
 root.querySelectorAll('.band h1:not(.sr),.band h2:not(.sr)').forEach(h=>{if(h.closest('.sw')||inView(h)||h.closest('[hidden]'))return;
  gsap.set(h,{autoAlpha:0});
  onView(h,'0px 0px -10% 0px',()=>{const sp=SplitText.create(h,{type:'lines',mask:'lines'});gsap.set(h,{autoAlpha:1});
   gsap.from(sp.lines,{yPercent:105,duration:.9,ease:'power3.out',stagger:.08,onComplete:()=>sp.revert()})})});
 // real photos reveal with a clip-path wipe
 root.querySelectorAll('.band figure img,.band .pic img,.band .row img,.bgv,.pp img').forEach(im=>{if(im.closest('.sw,.lgo,.hs,.seq')||inView(im))return;
  gsap.set(im,{clipPath:'inset(0 100% 0 0)'});
  onView(im,'0px 0px -8% 0px',()=>gsap.to(im,{clipPath:'inset(0 0% 0 0)',duration:1.1,ease:'power3.inOut',clearProps:'clipPath'}))});
};

// ---------- Accueil ----------
const accueil=(root,gsap,ST,mm)=>{
 // Réalisations: pinned horizontal gallery on desktop
 mm.add('(min-width:1025px)',()=>{const sec=document.getElementById('references'),w=sec&&sec.querySelector('.hsw'),tr=w&&w.querySelector('.mas');if(!tr)return;
  sec.classList.add('hs');const dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  const tw=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:w,pin:true,start:()=>{const av=innerHeight-hh(),h=w.offsetHeight;return h<av-48?'center '+(hh()+av/2):'top '+(hh()+24)},end:()=>'+='+dist(),scrub:.8,invalidateOnRefresh:true,anticipatePin:1}});
  return()=>{sec.classList.remove('hs');gsap.set(tr,{clearProps:'transform'})}});
 // text mask: the photo pans inside the giant word while scrolling
 const tw=document.querySelector('#securite .tm-w');if(tw){gsap.fromTo(tw,{backgroundPosition:'50% 0%'},{backgroundPosition:'50% 100%',ease:'none',scrollTrigger:{trigger:tw,start:'top bottom',end:'bottom top',scrub:true}})}
 // Pourquoi OTC: values one by one; pinned on desktop
 const pq=document.getElementById('pourquoi');if(pq){const items=[...pq.querySelectorAll('.pv')],n=pq.querySelector('.pq-n b');
  mm.add('(min-width:1025px)',()=>{pq.classList.add('pinned');gsap.set(items,{autoAlpha:.18,y:24});
   const tl=gsap.timeline({scrollTrigger:{trigger:pq.querySelector('.pq-pin'),pin:true,start:()=>'top '+hh(),end:'+=160%',scrub:.6,onUpdate:s=>{if(n)n.textContent=Math.min(4,1+Math.floor(s.progress*4*0.999))}}});
   items.forEach((it,k)=>tl.to(it,{autoAlpha:1,y:0,duration:1,ease:'power2.out'},k));
   return()=>{pq.classList.remove('pinned');gsap.set(items,{clearProps:'all'})}});
  mm.add('(max-width:1024px)',()=>{items.forEach(it=>{gsap.from(it,{autoAlpha:0,y:24,duration:.6,ease:'power2.out',scrollTrigger:{trigger:it,start:'top 90%',once:true}})})})}
};

const build=(view)=>{if(!ready)return;const root=document.getElementById('v-'+view);if(!root)return;
 if(ctx){ctx.revert();ctx=null}curV=view;
 const mm=gsap.matchMedia();
 ctx=gsap.context(()=>{common(root,gsap,ScrollTrigger);if(view==='accueil')accueil(root,gsap,ScrollTrigger,mm);(reg[view]||[]).forEach(f=>{try{f(root,gsap,ScrollTrigger,mm)}catch(e){console.warn(e)}})},root);
 const old=ctx.revert.bind(ctx);ctx.revert=()=>{mm.revert();old()};
 requestAnimationFrame(()=>ScrollTrigger.refresh())};

(async()=>{try{await get('gsap');await Promise.all([get('st'),get('sp')])}catch(e){return}
 gsap.registerPlugin(ScrollTrigger,SplitText);
 // Lenis smooth scrolling: desktop with a mouse only; touch devices keep native scrolling
 if(DESK.matches){try{await get('lenis');const lenis=new Lenis({lerp:.11,smoothWheel:true,prevent:n=>!!(n.closest&&n.closest('[data-lenis-prevent],#dsvg,.msheet,textarea,select'))});
  lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);window.OTC_lenis=lenis}catch(e){}}
 await (document.fonts?document.fonts.ready:Promise.resolve());
 ready=true;window.dispatchEvent(new Event('otc-motion'));
 build(document.documentElement.dataset.view||'accueil');
 addEventListener('otc:view',()=>{const v=document.documentElement.dataset.view;if(v&&v!==curV)build(v)});
 addEventListener('otc-lang',()=>setTimeout(()=>ScrollTrigger.refresh(),120));
 addEventListener('load',()=>ScrollTrigger.refresh());
 // bands rendered late (content-visibility on small screens) change heights: refresh once things settle
 if('ResizeObserver' in window){let t;const ro=new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>ScrollTrigger.refresh(),200)});document.querySelectorAll('.view').forEach(v=>ro.observe(v))}
})();
})();

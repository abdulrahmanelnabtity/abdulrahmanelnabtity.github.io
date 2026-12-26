(()=>{
const F='Makarios Faiz',N='NEXORA';
const P=[
['DONVARE','Fashion store',N,'#c9a14a','/nexora/donvare.jpg','A complete shop, from visual direction to development. Dark luxury built around one line: Wear The Difference.','Arabic and English, ordering through WhatsApp',[['Open the site','https://amazing-ticket-w46ez.ship.place/']]],
['Sanad','Dental clinic, concept',N,'#2f5b9a','/nexora/sanad.webp','A simple, bright identity that makes visiting a dentist feel reassuring.','Brand identity',[]],
['MakBook','3D landing page',F,'#a56bff','/work/makbook-c1.jpg','An interactive MacBook Pro page. Scrolling drives the laptop, the images and the text.','React, Three.js, GSAP, Tailwind CSS',[['Read about it','/work/makbook/'],['Open the site','https://gsap-macbook-lovat.vercel.app']]],
['Hoodis3D','3D product page',F,'#8fd0e0','/work/hoodis3d-1.jpg','Turn the 3D hoodie, change its colour and watch the character look around.','React 19, Three.js, GSAP, Tailwind CSS',[['Read about it','/work/hoodis3d/'],['Open the site','https://hoodis3-d.vercel.app/']]],
['E-Commerce','Online shop',F,'#2fae5c','/work/store-1.jpg','Browse, fill a cart, keep a wishlist, check out and see past orders.','React, Axios, Formik, Yup, Tailwind CSS',[['Read about it','/work/e-commerce/'],['Open the site','https://e-commarce-seven.vercel.app/']]],
['Mealify','Restaurant page',F,'#c3161c','/work/mealify.jpg','A restaurant page with a menu, chefs and a gallery.','Website',[['Open the site','https://mealify-beta.vercel.app']]],
['Daniels','Designer portfolio',F,'#4f86a8','/work/daniels.jpg','A one-page portfolio for a designer.','Website',[['Open the site','https://daniels-cyan.vercel.app']]]];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
/* DONVARE under Hoodis3D, Sanad in More builds */
function builds(){
 const h=document.querySelector('#work a[href="/work/hoodis3d/"]'),card=h&&h.closest('article'),list=document.querySelector('#work [class*="_more"] ul');
 if(card&&!document.getElementById('dv-card')){
  const c=card.cloneNode(true),q=s=>c.querySelector(s);c.id='dv-card';
  c.style.cssText='--bg:#0f2b24;--fg:#f1e9d8;--accent:#d6a644;--i:1.5';c.dataset.glow='#d6a644';
  q('h3').textContent='DONVARE';q('header p').textContent='Fashion store, by NEXORA';
  q('[class*="_summary"]').textContent='A complete shop, from visual direction to development. Dark luxury built around one line: Wear The Difference.';
  q('[class*="_made"]').textContent='Arabic and English, ordering through WhatsApp';
  q('[class*="_links"]').innerHTML='<a class="btn" href="https://amazing-ticket-w46ez.ship.place/">Open the site</a>';
  q('[class*="_media"]').innerHTML='<video src="/nexora/donvare.mp4" poster="/nexora/donvare.jpg" muted loop playsinline preload="none" aria-label="DONVARE website walkthrough" style="width:100%;height:100%;object-fit:cover"></video>';
  card.after(c);const v=q('video');v.muted=true;
  new IntersectionObserver(([e])=>{e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.4}).observe(v);
 }
 if(list&&!document.getElementById('sanad-li')&&list.firstElementChild){
  const li=list.firstElementChild.cloneNode(true);li.id='sanad-li';li.querySelector('a').href='#work';
  li.querySelector('[class*="_name"]').textContent='Sanad';li.querySelector('.quiet').textContent='Dental clinic concept, a bright and reassuring identity.';
  const i=li.querySelector('img');i.src='/nexora/sanad.webp';i.alt='Sanad brand mockups';list.append(li);
 }
}
/* glitch intro: robot to me, once, right after the squares intro */
(()=>{
 const R=document.documentElement;
 if(R.dataset.intro!=='play'||innerWidth>innerHeight||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const v=document.createElement('video');v.src='/deck/glitch.mp4';v.muted=true;v.playsInline=true;v.preload='auto';
 v.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:2147483000;background:#08110f;opacity:0;pointer-events:none;transition:opacity .45s';
 document.body.append(v);
 let done=false,started=false;
 const end=()=>{if(done)return;done=true;v.style.opacity=0;v.style.pointerEvents='none';setTimeout(()=>v.remove(),500)};
 const start=()=>{if(started||R.dataset.intro==='play')return;started=true;o.disconnect();v.style.opacity=1;v.style.pointerEvents='auto';v.play().then(()=>setTimeout(end,6000),end)};
 const o=new MutationObserver(start);o.observe(R,{attributes:true,attributeFilter:['data-intro']});
 v.onended=end;v.onerror=end;v.onclick=end;
})();
function mount(split){
 if(split.dataset.built)return;split.dataset.built=1;
 builds();
 const again=()=>setTimeout(()=>{dispatchEvent(new Event('load'));dispatchEvent(new Event('resize'))},250);again();
}
const scan=()=>{const w=document.querySelector('#skills [class*="_split"]');if(w)mount(w)};
addEventListener('load',()=>setTimeout(()=>{scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})},100),{once:true});
})();

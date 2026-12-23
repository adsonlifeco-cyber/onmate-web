/** Only adds visual layers. Authored copy, cards, forms and links stay in place. */
const hero=document.querySelector('.ga-hero,.ab-hero,.pj-hero,.sw-hero,.bm-top,.art-hero,.cx,.po-head');
if(hero){
  const family=document.body.dataset.omFamily;
  const groups=['website-landing-page','quang-cao-da-kenh','seo','thuong-mai-dien-tu','social-media','ai-tu-dong-hoa','du-lieu-phan-tich','tu-van-chien-luoc','crm-quan-ly-khach-hang'];
  const defaults={about:'tu-van-chien-luoc',projects:'social-media',software:'ai-tu-dong-hoa',journal:'social-media',article:'du-lieu-phan-tich',contact:'crm-quan-ly-khach-hang',policy:'website-landing-page'};
  const parentGroup=location.pathname.split('/')[2];
  const articleKinds={seo:'seo',ads:'quang-cao-da-kenh',web:'website-landing-page',website:'website-landing-page',ai:'ai-tu-dong-hoa',data:'du-lieu-phan-tich',ecommerce:'thuong-mai-dien-tu',ecom:'thuong-mai-dien-tu',social:'social-media',content:'social-media'};
  const kind=(family==='service'&&groups.includes(parentGroup)?parentGroup:null)||(family==='article'?articleKinds[hero.dataset.accent]:null)||defaults[family]||'website-landing-page';
  hero.classList.add('om-orbital-hero');hero.dataset.orbitKind=kind;
  const host=document.createElement('div');host.className='om-interior-orbit';host.setAttribute('aria-hidden','true');hero.prepend(host);
  const compact=matchMedia('(max-width:760px)');
  const copy=hero.querySelector('.hero-copy,.ab-hero-copy,.sw-copy,.bm-copy,.cx-copy,.ah-copy,.pj-copy,.film-hero>.lead');
  const slot=hero.querySelector('[data-om-orbit-slot]');
  const place=()=>{if(slot){slot.append(host);host.classList.add('is-inset');}else if(compact.matches&&copy){copy.after(host);host.classList.add('is-inset');}else{hero.prepend(host);host.classList.remove('is-inset');}};place();
  const button=document.createElement('button');button.type='button';button.className='om-orbit-motion';button.hidden=true;button.setAttribute('aria-label','Tạm dừng chuyển động 3D');button.setAttribute('aria-pressed','false');button.innerHTML='<span aria-hidden="true">Ⅱ</span>';const disclosure=slot?.closest('.identity-scene');
  (disclosure||hero).append(button);
  let api=null,ended=false;const life=new AbortController();
  compact.addEventListener('change',place,{signal:life.signal});
  disclosure?.addEventListener('toggle',()=>{if(disclosure.open)window.dispatchEvent(new Event('resize'));},{signal:life.signal});
  button.addEventListener('click',()=>{const paused=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',paused?'Bật chuyển động 3D':'Tạm dừng chuyển động 3D');button.firstChild.textContent=paused?'▷':'Ⅱ';api?.motion(!paused);},{signal:life.signal});
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{button.hidden=media.matches||!api;};media.addEventListener('change',sync,{signal:life.signal});
  const observer=new IntersectionObserver(async entries=>{
    if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();
    try{const{mountInteriorOrbit}=await import(family==='about'?'/universe/about-orbit.js?v=1':'/universe/interior-orbit.js?v=1');if(ended)return;api=mountInteriorOrbit(host,{kind,family});sync();window.__onmateInterior=Object.freeze({getStats:()=>api?.stats()});}
    catch{host.classList.add('is-fallback');}
  },{rootMargin:'120px'});observer.observe(host);
  addEventListener('pagehide',e=>{if(e.persisted)return;ended=true;life.abort();observer.disconnect();api?.dispose();},{once:true});
}

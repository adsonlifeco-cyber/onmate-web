// Presentation layer for /dich-vu/. All films, copy, links and playback remain
// owned by film.js and the authored page; search filters those existing rows.
const hero=document.querySelector('.film-hero'),room=document.querySelector('.film-room');
if(hero&&room){
 const life=new AbortController(),opts={signal:life.signal};
 const main=document.createElement('div');main.className='svc-hero-main';
 const copy=document.createElement('div');copy.className='svc-copy';
 for(const node of [...hero.children])if(!node.matches('.film-facts'))copy.append(node);
 const actions=document.createElement('div');actions.className='svc-actions';
 actions.innerHTML='<a href="#svc-library">Khám phá dịch vụ <span aria-hidden="true">↓</span></a><a href="#svc-player">Xem video <span aria-hidden="true">↗</span></a>';
 copy.append(actions);
 const art=document.createElement('div');art.className='svc-art';
 art.innerHTML='<img class="svc-art-fallback" src="/assets/services/cinema.svg" alt="" aria-hidden="true" width="720" height="540"><button type="button" class="svc-motion" aria-label="Tạm dừng chuyển động 3D" aria-pressed="false" hidden>Ⅱ</button>';
 main.append(copy,art);hero.prepend(main);
 room.id='svc-library';
 const player=room.querySelector('.film-player');player.id='svc-player';
 const bar=document.createElement('div');bar.className='svc-player-bar';bar.setAttribute('aria-hidden','true');
 bar.innerHTML='<span>PHÒNG CHIẾU ONMATE</span><span>VIDEO DỊCH VỤ</span>';player.prepend(bar);
 const nav=room.querySelector('.film-nav'),body=room.querySelector('.fn-body');
 const search=document.createElement('div');search.className='svc-search';
 search.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input type="search" aria-label="Tìm dịch vụ" placeholder="Tìm dịch vụ…" autocomplete="off" spellcheck="false"><button type="button" aria-label="Xóa tìm kiếm" hidden>×</button>';
 const status=document.createElement('p');status.className='svc-search-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 body.before(search,status);
 const input=search.querySelector('input'),clear=search.querySelector('button'),groups=[...body.querySelectorAll('.fn-group')];
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
 const rows=groups.map(group=>({group,name:normalize(group.querySelector('.fn-name').textContent),items:[...group.querySelectorAll('.fn-item')].map(a=>({a,row:a.closest('li'),name:normalize(a.dataset.title+' '+a.textContent)}))}));
 const syncDisclosure=()=>groups.forEach(g=>g.querySelector('.fn-head').setAttribute('aria-expanded',String(nav.classList.contains('is-searching')||g.classList.contains('is-open'))));
 function filter(){
  const query=normalize(input.value);let count=0;nav.classList.toggle('is-searching',!!query);clear.hidden=!input.value;
  for(const g of rows){let found=0;for(const item of g.items){const match=!query||query.split(/\s+/).every(word=>(g.name+' '+item.name).includes(word));item.row.classList.toggle('svc-filtered-out',!match);if(match)found++;}g.group.classList.toggle('svc-filtered-out',!found);count+=found;}
  status.textContent=query?(count?`${count} mục phù hợp`:'Chưa có dịch vụ phù hợp. Thử từ khóa khác.'):'';
  body.scrollTop=0;syncDisclosure();
 }
 input.addEventListener('input',filter,opts);
 clear.addEventListener('click',()=>{input.value='';filter();input.focus()},opts);
 input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.value='';filter()}},opts);
 // Group headers must choose a visible result rather than a filtered-out overview.
 nav.addEventListener('click',e=>{
  if(!input.value)return;const head=e.target.closest('.fn-head');
  if(head){const match=[...head.closest('.fn-group').querySelectorAll('.fn-item')].find(a=>!a.closest('li').classList.contains('svc-filtered-out'));if(match){e.preventDefault();e.stopImmediatePropagation();match.click();}}
 },{...opts,capture:true});
 nav.addEventListener('click',()=>{if(nav.classList.contains('is-searching'))syncDisclosure()},opts);
 let api=null,ended=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),motion=art.querySelector('.svc-motion');
 const syncMotion=()=>{motion.hidden=!api||reduced.matches};reduced.addEventListener('change',syncMotion,opts);
 motion.addEventListener('click',()=>{const paused=motion.getAttribute('aria-pressed')!=='true';motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Bật chuyển động 3D':'Tạm dừng chuyển động 3D');motion.textContent=paused?'▷':'Ⅱ';api?.motion(!paused)},opts);
 const io=new IntersectionObserver(async entries=>{if(!entries.some(e=>e.isIntersecting))return;io.disconnect();try{const{mountShowroom}=await import('/universe/services-cinema.js?v=1');if(ended)return;api=mountShowroom(art);syncMotion();window.__onmateShowroom={stats:()=>api.stats()}}catch{art.classList.add('is-fallback')}},{rootMargin:'100px'});io.observe(art);
 addEventListener('pagehide',e=>{if(e.persisted)return;ended=true;life.abort();io.disconnect();api?.dispose()},{once:true});
}

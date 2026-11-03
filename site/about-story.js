// A small reading guide. All content and links remain available without JS.
const nav=document.querySelector('.abx-nav');
if(nav){
 const links=[...nav.querySelectorAll('a')],sections=links.map(a=>document.querySelector(a.hash)).filter(Boolean);
 const life=new AbortController();let frame=0;
 const update=()=>{frame=0;const edge=nav.getBoundingClientRect().bottom+100;let current=sections[0];for(const section of sections)if(section.getBoundingClientRect().top<=edge)current=section;for(const a of links){if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}};
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
 addEventListener('scroll',schedule,{passive:true,signal:life.signal});addEventListener('resize',schedule,{passive:true,signal:life.signal});
 addEventListener('pagehide',e=>{if(!e.persisted){life.abort();cancelAnimationFrame(frame)}},{once:true});update();
}

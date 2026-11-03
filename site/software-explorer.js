// Accessible, manual exploration. All seven panels remain readable without JS.
const root=document.querySelector('[data-software-explorer]');
if(root){
 const list=root.querySelector('.sx-tabs');
 const tabs=[...root.querySelectorAll('[data-sx-tab]')];
 const panels=[...root.querySelectorAll('[data-sx-panel]')];
 const compact=matchMedia('(max-width:820px)');
 const selectedFromHash=()=>tabs.findIndex(t=>t.hash===location.hash);
 let selected=Math.max(0,selectedFromHash());
 list.setAttribute('role','tablist');
 const orientation=()=>list.setAttribute('aria-orientation',compact.matches?'horizontal':'vertical');
 orientation();
 tabs.forEach((tab,i)=>{tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panels[i].id);panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',tab.id);panels[i].tabIndex=0;});
 const select=(index,{focus=false,save=false}={})=>{
  selected=(index+tabs.length)%tabs.length;
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===selected));tab.tabIndex=i===selected?0:-1;panels[i].hidden=i!==selected;});
  if(focus)tabs[selected].focus({preventScroll:true});
  if(compact.matches){const tab=tabs[selected];list.scrollTo({left:Math.max(0,tab.offsetLeft-list.offsetLeft-2),behavior:'instant'});}
  if(save)history.replaceState(null,'',tabs[selected].hash);
 };
 compact.addEventListener('change',()=>{orientation();select(selected);});
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',e=>{e.preventDefault();select(i,{save:true});});
  tab.addEventListener('keydown',e=>{
   const next=compact.matches?'ArrowRight':'ArrowDown',prev=compact.matches?'ArrowLeft':'ArrowUp';
   const to=e.key===next?selected+1:e.key===prev?selected-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;
   if(to!==null){e.preventDefault();select(to,{focus:true,save:true});}
  });
 });
 addEventListener('hashchange',()=>{const i=selectedFromHash();if(i>=0)select(i);});
 root.classList.add('is-enhanced');select(selected);
}

// Journal: category browsing, ordered reading paths, accent-insensitive search.
const grid=document.getElementById('blog-grid');
if(grid){
 const cards=[...grid.querySelectorAll('.bm-card')],bySlug=new Map(cards.map(c=>[c.dataset.slug,c]));
 const goals=[...document.querySelectorAll('.bm-goal')],categories=[...document.querySelectorAll('[data-category-filter]')];
 const input=document.getElementById('article-search'),search=input.closest('.bm-search');
 const clearText=document.getElementById('blog-x'),clearAll=document.getElementById('blog-clear');
 const title=document.getElementById('list-title'),counter=document.getElementById('blog-result-count'),empty=document.getElementById('blog-empty');
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
 const params=new URLSearchParams(location.search);
 let goal=goals.find(g=>g.dataset.goal===params.get('goal'))||null;
 let category=goal?'':categories.find(c=>c.dataset.categoryFilter===params.get('category'))?.dataset.categoryFilter||'';
 input.value=params.get('q')||'';
 function readSet(){try{const value=JSON.parse(localStorage.getItem('onmate-read'));return new Set(Array.isArray(value)?value:[]);}catch{return new Set()}}
 function render(sync=true){
  const words=fold(input.value.trim()).split(/\s+/).filter(Boolean),read=readSet();
  const path=goal?.dataset.slugs.split(' '),order=path?path.map(s=>bySlug.get(s)).filter(Boolean):cards;
  const visible=order.filter(c=>(!category||c.dataset.category===category)&&words.every(w=>c.dataset.search.includes(w))),shown=new Set(visible);
  [...visible,...cards.filter(c=>!shown.has(c))].forEach(c=>grid.append(c));
  cards.forEach(c=>{c.hidden=!shown.has(c);c.classList.toggle('is-read',read.has(c.dataset.slug));const step=c.querySelector('.bm-step');if(step)step.textContent=path?'Bước '+(path.indexOf(c.dataset.slug)+1):'';});
  goals.forEach(g=>{g.setAttribute('aria-pressed',String(g===goal));const slugs=g.dataset.slugs.split(' '),done=slugs.filter(s=>read.has(s)).length;g.querySelector('.bm-goal-read').textContent=done===slugs.length?'Đã đọc hết':done?'Đã đọc '+done+'/'+slugs.length:'';});
  categories.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.categoryFilter===category)));
  const categoryButton=categories.find(c=>c.dataset.categoryFilter===category);
  title.textContent=goal?'Lộ trình: '+goal.dataset.title:words.length?'Kết quả tìm kiếm':category?categoryButton.childNodes[0].textContent.trim():'Tất cả bài viết';
  const done=visible.filter(c=>read.has(c.dataset.slug)).length;
  counter.textContent=visible.length+' bài · '+(goal?'theo lộ trình đã chọn':'mới nhất trước')+(done?' · đã đọc '+done:'');
  clearText.hidden=!input.value;clearAll.hidden=!goal&&!category&&!words.length;search.classList.toggle('has-value',!!input.value);
  empty.hidden=!!visible.length;grid.hidden=!visible.length;
  if(sync){const url=new URL(location.href);for(const [key,value] of [['goal',goal?.dataset.goal],['category',category],['q',input.value.trim()]]){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);}history.replaceState(null,'',url);}
 }
 function showResults(){const bar=document.getElementById('danh-sach'),top=bar.getBoundingClientRect().top;if(top>innerHeight*.45||top<85)bar.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}
 goals.forEach(g=>g.addEventListener('click',()=>{goal=goal===g?null:g;category='';input.value='';render();showResults();}));
 categories.forEach(c=>c.addEventListener('click',()=>{category=c.dataset.categoryFilter;goal=null;render();}));
 document.querySelectorAll('.bm-kw').forEach(k=>k.addEventListener('click',()=>{input.value=k.dataset.q;render();showResults();}));
 input.addEventListener('input',()=>render());
 input.addEventListener('keydown',e=>{if(e.key==='Escape'&&input.value){input.value='';render();}if(e.key==='Enter')showResults();});
 clearText.addEventListener('click',()=>{input.value='';render();input.focus();});
 const reset=()=>{goal=null;category='';input.value='';render();};
 clearAll.addEventListener('click',reset);
 document.getElementById('blog-reset').addEventListener('click',()=>{reset();input.focus();});
 addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return;e.preventDefault();input.focus();});
 addEventListener('pageshow',()=>render(false));
 render(false);
}

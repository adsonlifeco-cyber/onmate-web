const root=document.documentElement;
if(root.dataset.surface==='home') root.classList.add('work-ready');
const path=location.pathname.split('/').filter(Boolean).filter(s=>s!=='index.html');
if(path[0]==='dich-vu' && path[1])import('./examples.js').then(m=>m.serviceSample(path[1],path[2]));
if(root.dataset.surface==='missing' && !document.querySelector('.error-brand')){
  const link=document.createElement('a');link.href='/';link.className='error-brand';link.setAttribute('aria-label','ONMATE · Trang chủ');document.querySelector('main')?.prepend(link);
}

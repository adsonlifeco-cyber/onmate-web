import {services} from '/navigation-data.js';

export const features=[
 ['website-landing-page','website-ban-hang'],
 ['quang-cao-da-kenh','google-ads'],
 ['du-lieu-phan-tich','ga4'],
 ['crm-quan-ly-khach-hang','lead-pipeline']
];
const manifests=new Map();

export function entry(groupSlug,childSlug) {
  const group=services.find(g=>g.slug===groupSlug);
  if(!group)return;
  const child=group.children.find(c=>c.slug===childSlug)||group.children[0];
  return child && {group,child};
}
async function screens({group,child}){
  if(!manifests.has(group.slug)){
    const load=fetch('/menu-demos/'+group.slug+'.json').then(r=>{
      if(!r.ok)throw Error('manifest');return r.json();
    }).catch(error=>{manifests.delete(group.slug);throw error;});
    manifests.set(group.slug,load);
  }
  const data=await manifests.get(group.slug);
  const steps=data[child.slug]?.steps;
  if(!steps?.length)throw Error('missing steps');
  return steps;
}

export function sampleViewer(largeLink=false) {
  const host=document.createElement('div');
  host.className='work-viewer';
  host.innerHTML=`<div class="work-caption"><span>Ví dụ minh họa</span><button class="work-enlarge" type="button" aria-label="Phóng to màn hình minh họa">Phóng to ↗</button></div>
  <div class="work-picture"><img alt="" decoding="sync"><div class="work-reel" role="group" aria-label="Các bước trong ví dụ"></div></div>
  <div class="work-controls"><div aria-live="polite"><strong></strong><p></p></div>
  <div class="work-paging"><button type="button" aria-label="Bước trước">←</button><output></output><button type="button" aria-label="Bước tiếp">→</button></div></div>`;
  const image=host.querySelector('img'),label=host.querySelector('strong'),desc=host.querySelector('.work-controls p');
  const output=host.querySelector('output'),[back,next]=host.querySelectorAll('.work-paging button');
  const link=document.createElement('a');link.className='work-direct';
  if(largeLink)host.append(link);
  const modal=document.createElement('dialog');modal.className='work-modal';modal.setAttribute('aria-label','Chi tiết màn hình minh họa');
  modal.innerHTML='<div><strong></strong><button type="button" autofocus>Đóng ×</button></div><img alt=""><p></p>';
  const close=modal.querySelector('button');
  close.addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
  host.append(modal);
  const enlarge=host.querySelector('.work-enlarge');
  enlarge.addEventListener('click',()=>{if(!current)return;modal.querySelector('img').src=image.src;modal.querySelector('img').alt=image.alt;
    modal.querySelector('strong').textContent=current.child.title+' / '+label.textContent;modal.querySelector('p').textContent=desc.textContent;modal.showModal();});
  let current,steps=[],index=0,sequence=0;
  const reel=host.querySelector('.work-reel');
  function buildReel(){
    reel.replaceChildren();
    for(const [n,step] of steps.entries()){
      const button=document.createElement('button');
      button.type='button';
      const number=document.createElement('span');
      number.textContent=String(n+1).padStart(2,'0');
      button.append(number,document.createTextNode(step.t));
      button.addEventListener('click',()=>{index=n;render();});
      reel.append(button);
    }
  }
  function render(){
    Array.from(reel.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(n===index)));
    const item=steps[index];image.src='/menu-demos/'+item.i;image.width=item.w;image.height=item.h;image.alt=current.child.title+' · '+item.t;
    label.textContent=item.t;desc.textContent=item.s;output.textContent=(index+1)+' / '+steps.length;
    back.disabled=index===0;next.disabled=index===steps.length-1;enlarge.disabled=false;
    const destination=new URL(current.child.href,location.origin);destination.searchParams.set('buoc',String(index+1));
    link.href=destination.pathname+destination.search;link.textContent='Xem dịch vụ '+current.child.title+' ↗';
    host.dataset.service=current.child.slug;host.dataset.step=String(index+1);
  }
  back.addEventListener('click',()=>{if(index){index--;render();}});next.addEventListener('click',()=>{if(index+1<steps.length){index++;render();}});
  return {host,async show(choice,start=1){
    const token=++sequence;
    try{
      const data=await screens(choice);if(token!==sequence)return false;
      steps=data;current=choice;index=Math.min(Math.max((Number.isInteger(start)?start:1)-1,0),data.length-1);buildReel();render();return true;
    }catch{if(token===sequence && !current){label.textContent='Chưa tải được màn hình mẫu';desc.textContent='';image.removeAttribute('src');back.disabled=next.disabled=enlarge.disabled=true;
      link.href=choice.child.href;link.textContent='Xem dịch vụ '+choice.child.title+' ↗';}return false;}
  }};
}

export async function serviceSample(groupSlug, childSlug) {
  const figure = document.querySelector('.service-visual');
  const trigger = figure?.querySelector('.sample-trigger');
  const choice = entry(groupSlug, childSlug);
  if (!trigger || !choice) return;

  const image = figure.querySelector('.service-scene');
  const label = trigger.querySelector('span');
  const title = label.textContent;
  const viewer = sampleViewer();
  const start = Number(new URLSearchParams(location.search).get('buoc'));
  const linked = Number.isInteger(start) && start > 0;
  const initialStep = linked ? start : Number(trigger.dataset.initialStep);
  if (!await viewer.show(choice, initialStep)) return;

  viewer.host.id = 'service-example';
  image.after(viewer.host);
  trigger.setAttribute('aria-controls', viewer.host.id);
  trigger.hidden = false;
  function display(open) {
    image.hidden = open;
    viewer.host.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Thu gọn mẫu' : title;
  }
  trigger.addEventListener('click', () => display(viewer.host.hidden));
  display(linked);
}

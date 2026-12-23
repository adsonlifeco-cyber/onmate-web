import {features,entry,sampleViewer} from './examples.js';
function scene(label,nodes){
  const exp=document.createElement('details');exp.className='original-scene';
  const summary=document.createElement('summary');summary.textContent=label;const stage=document.createElement('div');stage.className='original-stage';
  stage.append(...nodes.filter(Boolean));exp.append(summary,stage);exp.addEventListener('toggle',()=>window.dispatchEvent(new Event('resize')));return exp;
}
export async function home(){
  const hero = document.querySelector('#gateway');
  if (!hero) return;
  if (hero.querySelector('#studio-cover')) {
    setupScenes(hero);
    return;
  }
  const copy = hero.querySelector('.pu-hero-copy');
  if (!copy) return;
  const panel=document.createElement('section');panel.className='work-home';panel.setAttribute('aria-labelledby','work-title');
  panel.innerHTML='<div class="work-directory"><h2 id="work-title">Mẫu công việc</h2><div class="work-options" role="group" aria-label="Chọn dịch vụ để xem ví dụ"></div></div>';
  const options=panel.querySelector('.work-options'),viewer=sampleViewer(true);panel.append(viewer.host);
  const choices=features.map(pair=>entry(...pair)).filter(Boolean);
  const buttons=[];
  async function choose(i){if(await viewer.show(choices[i])){
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
  }}
  for(const [i,choice] of choices.entries()){
    const btn=document.createElement('button');btn.type='button';btn.textContent=choice.child.title;
    btn.addEventListener('click',()=>choose(i));options.append(btn);buttons.push(btn);
  }
  const title=copy.querySelector('h1'),claim=document.createElement('h2');claim.className='original-claim';claim.append(...title.childNodes);
  const mission=document.querySelector('#vi-sao .pu-mission-copy');
  const claimBlock=document.createElement('div');claimBlock.className='home-claim';claimBlock.append(claim,copy.querySelector('.pu-hero-assurance'));
  mission.before(claimBlock);
  copy.querySelector('.pu-lead').textContent='Website, quảng cáo, dữ liệu và AI cho doanh nghiệp.';
  const outcome=document.createElement('span');
  outcome.textContent='với vận hành.';
  title.replaceChildren(document.createTextNode('Kết nối marketing '),outcome);
  const primary=copy.querySelector('.pu-btn-primary'), secondary=copy.querySelector('.pu-link');
  primary.firstChild.textContent='Nhận tư vấn ';
  secondary.firstChild.textContent='Xem dịch vụ ';
  setupScenes(hero, panel);
  await choose(0);
}

function setupScenes(hero, panel) {
  const visual=scene('Xem cảnh quỹ đạo',[hero.querySelector('.pu-hero-art'),hero.querySelector('.pu-scrollcue')]);
  const tools=document.createElement('div');tools.className='home-utilities';tools.append(hero.querySelector('.pu-hero-bottom'),visual);
  if (panel) hero.append(panel);
  hero.append(tools);
  const intro=document.querySelector('#vi-sao .pu-mission-intro>.pu-wrap');
  intro.append(scene('Xem minh họa sứ mệnh',[intro.querySelector('.pu-mission-art'),intro.querySelector('.om-mission-caption'),intro.querySelector('.om-mission-motion')]));
  const explore=document.querySelector('#chon-huong .pu-explorer-grid');explore.append(scene('Xem bản đồ dịch vụ',[explore.querySelector('.pu-universe-stage')]));
  document.documentElement.classList.add('work-ready');
}

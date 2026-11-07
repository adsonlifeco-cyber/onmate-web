export function showConnectionRecovery(session){
 if(document.getElementById('cms-connection-recovery'))return;
 const box=document.createElement('section');box.id='cms-connection-recovery';box.className='cms-connection-recovery';box.setAttribute('role','alert');
 const title=document.createElement('strong');title.textContent='Cần kết nối lại GitHub';
 const detail=document.createElement('p');
 detail.textContent=session.user.role==='admin'
  ?'CMS chưa tải được nội dung. Kết nối lại GitHub trong tab mới, sau đó quay lại đây. Giữ lại phần đang soạn trước khi tải lại CMS.'
  :'CMS chưa tải được nội dung. Hãy nhờ quản trị viên kết nối lại GitHub, sau đó tải lại CMS. Bài viết của bạn chưa bị xoá.';
 box.append(title,detail);
 if(session.user.role==='admin'){
  const link=document.createElement('a');link.href='/auth?mode=accounts';link.target='_blank';link.rel='noopener';link.textContent='Kết nối lại GitHub';box.append(link);
 }
 const reload=document.createElement('button');reload.type='button';reload.textContent='Tải lại CMS';reload.addEventListener('click',()=>location.reload());box.append(reload);
 document.body.append(box);
}

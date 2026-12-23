import {assistantLane, plans} from './plans.js';

export function setupConversation() {
  const offer = document.querySelector('#chat-offer');
  function choosePlan(index) {
    const href = assistantLane.keys[index];
    offer.dataset.choose = href;
    offer.textContent = 'Xem giải pháp · ' + plans.get(href).title;
  }
  const thread = document.querySelector('#thread');
  const replies = document.querySelector('#replies');
  const ticket = document.querySelector('#ticket');
  const views = document.querySelectorAll('[data-view]');
  const dialogSteps = {
    intro: {
      message: 'Chào bạn, mình là trợ lý AI của Đèn An. Bạn muốn xem đèn hay hẹn ghé cửa hàng?',
      choices: [['Đèn cho bàn ăn 4 người','lamp'],['Hẹn xem đèn ngày mai','visit'],['Nhờ nhân viên gọi lại','call']],
      job:'Chưa có yêu cầu. Chọn một câu hỏi ở phía khách hàng để bắt đầu.'
    },
    lamp: {
      message:'Bạn thử mẫu đèn thả Mây đường kính 35 cm nhé. Chụp đèn tỏa ánh sáng ấm, phù hợp bàn ăn nhỏ. Bạn muốn xem trực tiếp hay cần tư vấn thêm?',
      choices:[['Hẹn xem ngày mai','visit'],['Nhờ tư vấn thêm','call']],
      job:'Khách quan tâm đèn bàn ăn 4 người. Trợ lý đã gợi ý mẫu Mây 35 cm và đang chờ khách chọn bước tiếp theo.', plan:0
    },
    visit: {
      message:'Ngày mai bạn muốn ghé vào giờ nào? Nhân viên sẽ kiểm tra và xác nhận lại vào buổi sáng.',
      choices:[['10 giờ sáng','morning'],['3 giờ chiều','afternoon']],
      job:'Khách muốn ghé ngày mai, đang chờ chọn giờ. Chưa xác nhận lịch.', plan:1
    },
    call: {
      message:'Mình có thể chuyển nội dung cuộc trò chuyện này cho nhân viên để họ liên hệ lại qua kênh bạn đang nhắn. Bạn đồng ý chứ?',
      choices:[['Đồng ý chuyển','handoff'],['Để sau','later']],
      job:'Đang chờ khách đồng ý chuyển nội dung cuộc trò chuyện cho nhân viên.',plan:2
    },
    handoff: {
      message:'Mình đã chuyển yêu cầu mẫu. Nhân viên sẽ nhắn bạn để hẹn giờ gọi.',
      job:'Khách đồng ý chuyển hội thoại. Việc tiếp theo là nhắn khách để thống nhất giờ gọi.', plan:2
    },
    later: {message:'Được ạ, bạn có thể quay lại khi cần.', job:'Khách chưa đồng ý. Không chuyển hội thoại hoặc tạo lịch gọi.'}
  };
  for (const [name,time] of [['morning','10:00'],['afternoon','15:00']]) {
    dialogSteps[name] = {
      message:'Mình đã ghi nhận giờ bạn chọn. Lịch ' + time + ' ngày mai đang chờ nhân viên xác nhận.',
      job:'Đề nghị hẹn lúc ' + time + ' ngày mai. Kiểm tra lịch cửa hàng và nhắn lại cho khách để xác nhận.',plan:1
    };
  }
  const changeView = name => {
    for (const button of views) {
      const active = button.dataset.view === name;
      button.setAttribute('aria-pressed',String(active));
      document.getElementById(button.dataset.view).hidden = !active;
    }
    if (name === 'customer') thread.scrollTop = thread.scrollHeight;
  };
  for(const tab of views) tab.addEventListener('click',()=>changeView(tab.dataset.view));
  document.querySelector('#chat-back').addEventListener('click',()=>changeView('customer'));
  function speak(text,role) {
    const bubble = document.createElement('p');
    bubble.className = role;
    bubble.textContent = text;
    thread.appendChild(bubble);
  }
  let lamp = false;
  function render(key) {
    const step = dialogSteps[key];
    if (key === 'lamp') lamp = true;
    speak(step.message,'bot');
    ticket.textContent = (lamp && ['morning','afternoon','handoff'].includes(key) ? 'Mẫu Mây 35 cm cho bàn ăn 4 người. ' : '') + step.job;
    if (step.plan !== undefined) choosePlan(step.plan);
    replies.replaceChildren();
    for (const [label,target] of step.choices || [['Xem phía nhân viên','staff']]) {
      const option = document.createElement('button');
      option.type = 'button';
      option.textContent = label;
      option.addEventListener('click',()=>{
        if (target === 'staff') {
          changeView('staff');
          document.querySelector('#chat-back').focus({preventScroll:true});
          return;
        }
        speak(label,'buyer');
        render(target);
        replies.firstElementChild.focus({preventScroll:true});
      });
      replies.appendChild(option);
    }
    thread.scrollTop = thread.scrollHeight;
  }
  document.querySelector('.restart').addEventListener('click',()=>{
    lamp = false;
    thread.replaceChildren();
    changeView('customer');
    choosePlan(0);
    render('intro');
  });
  choosePlan(0);
  render('intro');
}

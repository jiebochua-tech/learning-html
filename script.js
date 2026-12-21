//1. 找到页面上的表单和记录展示区
const form = document.getElementById('checkin-form');
const recordList = document.getElementById('record-list');
//2. 监听表单的“提交”事件
form.addEventListener('submit', function(event) {
  event.preventDefault(); //阻止浏览器默认刷新页面的行为

  const date = document.getElementbyId('date-input').value;
  const quote = document.getElementById('quote-input').value;
  const content = document.getElementById('content-input').value;

  const card = document.createElement('div');
  card.stylebackgroundCoor = '#f8fafc';
  card.style.border = '1px solid #e2e8f0';
  card.style.radius = '8px';
  card.style.padding = '12px';
  card.style.marginTop = '12px';

  card.innerHTML = `
  <p><strong>日期：</strong>${date}</p>
  <p><strong?每日名言：</strong>${date}</p>
  `;

  recordList.prepend(card);
  form.reset();
});
//1. 找到页面上的表单和记录展示区
const form = document.getElementById('checkin-form');
const recordList = document.getElementById('record-list');
// 从浏览器本地存储中读取历史记录；如果以前没存过，就创建一个空数组 []
let records = JSON.parse(localStorage.getItem('myCheckins')) || [];
function renderCard(item) {
  const card = document.createElement('div')
  card.style.backgroundColor = '#f8fafc';
  card.style.border = '1px solid #e2e8f0';
  card.style.borderRadius = '8px';
  card.style.padding = '12px';
  card.style.marginTop = '12px';

  card.innerHTML = `
    <p><strong>📅 日期：</strong>${item.date}</p>
    <p><strong>💡 每日名言：</strong>${item.quote}</p>
    <p><strong>📝 学习内容：</strong>${item.content}</p>
  `;

  recordList.prepend(card);
}
//2. 监听表单的“提交”事件
form.addEventListener('submit', function(event) {
  event.preventDefault(); //阻止浏览器默认刷新页面的行为

  const date = document.getElementById('date-input').value;
  const quote = document.getElementById('quote-input').value;
  const content = document.getElementById('content-input').value;

  const card = document.createElement('div');
  card.style.backgroundColor = '#f8fafc';
  card.style.border = '1px solid #e2e8f0';
  card.style.borderRadius = '8px';
  card.style.padding = '12px';
  card.style.marginTop = '12px';

  card.innerHTML = `
  <p><strong>📅 日期：</strong>${date}</p>
  <p><strong>💡 每日名言：</strong>${quote}</p>
  <p><strong>📝 学习内容：</strong>${content}</p>
  `;

  recordList.prepend(card);
  form.reset();
});
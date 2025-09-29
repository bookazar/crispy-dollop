
const input = document.getElementById('newTodo');
const list = document.getElementById('list');
document.getElementById('addBtn').onclick = () => {
  const t = input.value.trim();
  if(!t) return;
  const li = document.createElement('li');
  li.textContent = t;
  li.onclick = () => li.remove();
  list.appendChild(li);
  input.value='';
};

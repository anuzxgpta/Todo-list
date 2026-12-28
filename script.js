const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const count = document.getElementById('count');

let tasks = [];
try { tasks = JSON.parse(localStorage.getItem('tasks')) || []; } catch (e) {}

function save() {
  try { localStorage.setItem('tasks', JSON.stringify(tasks)); } catch (e) {}
}

function render() {
  list.innerHTML = '';

  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.setAttribute('aria-label', 'Done: ' + task.text);
    box.onchange = () => { task.done = box.checked; save(); render(); };

    const span = document.createElement('span');
    span.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';
    del.onclick = () => { tasks.splice(i, 1); save(); render(); };

    li.append(box, span, del);
    list.append(li);
  });

  const left = tasks.filter(t => !t.done).length;
  count.textContent = tasks.length
    ? `${left} task${left === 1 ? '' : 's'} left`
    : 'No tasks yet. Add your first one below.';
}

form.onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  save();
  render();
};

render();
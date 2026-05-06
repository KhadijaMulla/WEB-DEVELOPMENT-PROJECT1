// ===== STATE =====
let tasks = JSON.parse(localStorage.getItem('tasko-v2') || '[]');
let currentFilter = 'all';

// ===== PAGE NAVIGATION =====
function showApp() {
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('appPage').classList.add('active');
  render();
}

function showLanding() {
  document.getElementById('appPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('active');
}

// ===== SAVE =====
function saveTasks() {
  localStorage.setItem('tasko-v2', JSON.stringify(tasks));
}

// ===== ADD TASK =====
function addTask() {
  const input    = document.getElementById('taskInput');
  const priority = document.getElementById('prioritySelect').value;
  const text     = input.value.trim();

  if (!text) {
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
    input.focus();
    return;
  }

  tasks.unshift({
    id: Date.now(),
    text,
    priority,
    done: false
  });

  saveTasks();
  input.value = '';
  input.focus();
  render();
}

// ===== TOGGLE DONE =====
function toggleTask(id) {
  const t = tasks.find(t => t.id === id);
  if (t) { t.done = !t.done; saveTasks(); render(); }
}

// ===== DELETE TASK =====
function deleteTask(id) {
  const li = document.querySelector(`[data-id="${id}"]`);
  if (li) {
    li.classList.add('removing');
    setTimeout(() => {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      render();
    }, 280);
  }
}

// ===== CLEAR DONE =====
function clearDone() {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
}

// ===== FILTER =====
function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  render();
}

// ===== RENDER =====
function render() {
  const list       = document.getElementById('taskList');
  const emptyState = document.getElementById('emptyState');
  const statsText  = document.getElementById('statsText');
  const headerStats = document.getElementById('headerStats');

  let filtered = tasks;
  if (currentFilter === 'active') filtered = tasks.filter(t => !t.done);
  if (currentFilter === 'done')   filtered = tasks.filter(t =>  t.done);

  list.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.classList.add('visible');
  } else {
    emptyState.classList.remove('visible');
    filtered.forEach(task => list.appendChild(createTaskEl(task)));
  }

  const total  = tasks.length;
  const done   = tasks.filter(t => t.done).length;
  const active = total - done;

  statsText.textContent   = `${total} task${total !== 1 ? 's' : ''} · ${active} active · ${done} done`;
  headerStats.textContent = `${total} tasks`;
}

// ===== CREATE TASK ELEMENT =====
function createTaskEl(task) {
  const li = document.createElement('li');
  li.className = `task-item${task.done ? ' done' : ''}`;
  li.dataset.id = task.id;
  li.dataset.priority = task.priority;

  const check = document.createElement('div');
  check.className = `task-check${task.done ? ' checked' : ''}`;
  check.addEventListener('click', () => toggleTask(task.id));

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = task.text;

  const badge = document.createElement('span');
  badge.className = `priority-badge ${task.priority}`;
  badge.textContent = task.priority;

  const del = document.createElement('button');
  del.className = 'delete-btn';
  del.textContent = '✕';
  del.addEventListener('click', () => deleteTask(task.id));

  li.append(check, span, badge, del);
  return li;
}

// ===== ENTER KEY =====
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('taskInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') addTask();
  });
  render();
});
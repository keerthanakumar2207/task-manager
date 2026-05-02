
// ===== STEP 1: Data Setup =====
let tasks = JSON.parse(localStorage.getItem('tasks')) || [
  { id:1, text:'Learn HTML basics', priority:'high', category:'Study', done:true, date:'Today' },
  { id:2, text:'Build a portfolio website', priority:'medium', category:'Work', done:false, date:'Today' },
  { id:3, text:'Practice CSS animations', priority:'low', category:'Study', done:false, date:'Today' },
];
let filter = 'all';
let nextId = tasks.length + 1;

// ===== STEP 2: Date =====
const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const now = new Date();
document.getElementById('dateLabel').textContent =
  `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;

// ===== STEP 3: Enter key =====
document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ===== STEP 4: Add Task =====
function addTask() {
  const text = document.getElementById('taskInput').value.trim();
  if (!text) { showToast('⚠️ Please enter a task!'); return; }

  const task = {
    id: nextId++,
    text,
    priority: document.getElementById('prioritySelect').value,
    category: document.getElementById('categorySelect').value,
    done: false,
    date: 'Today'
  };

  tasks.unshift(task);
  document.getElementById('taskInput').value = '';
  save(); render();
  showToast('✅ Task added!');
}

// ===== STEP 5: Toggle Done =====
function toggleDone(id) {
  tasks = tasks.map(t => t.id === id ? {...t, done: !t.done} : t);
  save(); render();
}

// ===== STEP 6: Delete Task =====
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save(); render();
  showToast('🗑️ Task deleted!');
}

// ===== STEP 7: Filter =====
function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

// ===== STEP 8: Render =====
function render() {
  const list = document.getElementById('taskList');

  // Filter tasks
  let filtered = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'pending') return !t.done;
    if (filter === 'done') return t.done;
    if (filter === 'high') return t.priority === 'high';
    return t.category === filter;
  });

  // Update stats
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pending = total - done;
  const pct = total > 0 ? Math.round((done/total)*100) : 0;
  document.getElementById('totalCount').textContent = total;
  document.getElementById('doneCount').textContent = done;
  document.getElementById('pendingCount').textContent = pending;
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';

  // Empty state
  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty">
        <span class="empty-icon">📭</span>
        No tasks here! Add one above.
      </div>`;
    return;
  }

  // Render tasks
  list.innerHTML = filtered.map(t => `
    <div class="task-item ${t.priority} ${t.done ? 'done' : ''}" id="task-${t.id}">
      <div class="task-check ${t.done ? 'checked' : ''}" onclick="toggleDone(${t.id})"></div>
      <div class="task-body">
        <div class="task-text">${t.text}</div>
        <div class="task-meta">
          <span class="priority-badge priority-${t.priority}">${t.priority}</span>
          <span>${t.category}</span>
          <span>${t.date}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="icon-btn" onclick="deleteTask(${t.id})">🗑️</button>
      </div>
    </div>
  `).join('');
}

// ===== STEP 9: Save to localStorage =====
function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ===== STEP 10: Toast =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// Initial render
render();


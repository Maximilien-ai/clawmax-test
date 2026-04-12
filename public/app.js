const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const stats = document.getElementById('stats');
const emptyState = document.getElementById('empty-state');
const refreshButton = document.getElementById('refresh-button');
const template = document.getElementById('todo-item-template');

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error || 'Request failed');
  }
  return payload;
}

function renderTodos(todos) {
  list.innerHTML = '';
  emptyState.hidden = todos.length > 0;

  const completeCount = todos.filter(todo => todo.completed).length;
  stats.textContent = `${todos.length} total · ${completeCount} done · ${todos.length - completeCount} open`;

  for (const todo of todos) {
    const node = template.content.firstElementChild.cloneNode(true);
    const checkbox = node.querySelector('.todo-toggle');
    const text = node.querySelector('.todo-text');
    const deleteButton = node.querySelector('.todo-delete');

    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', async () => {
      await request(`/api/todos/${todo.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ completed: checkbox.checked })
      });
      await loadTodos();
    });

    text.textContent = todo.text;
    if (todo.completed) text.classList.add('done');

    deleteButton.addEventListener('click', async () => {
      await request(`/api/todos/${todo.id}`, { method: 'DELETE' });
      await loadTodos();
    });

    list.appendChild(node);
  }
}

async function loadTodos() {
  const payload = await request('/api/todos');
  renderTodos(payload.todos);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  await request('/api/todos', {
    method: 'POST',
    body: JSON.stringify({ text })
  });

  input.value = '';
  input.focus();
  await loadTodos();
});

refreshButton.addEventListener('click', loadTodos);
loadTodos().catch(error => {
  stats.textContent = `Load error: ${error.message}`;
});

import { format, formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';


function createProjectElement(project, onSelect, onEdit, onDelete) {
  const projectEl = document.createElement('div');
  projectEl.classList.add('project-item');

  const nameSpan = document.createElement('span');
  nameSpan.textContent = project.name;
  nameSpan.style.cursor = 'pointer';
  nameSpan.addEventListener('click', () => onSelect(project.id));
  projectEl.appendChild(nameSpan);

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => onEdit(project.id));
  projectEl.appendChild(editBtn);

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => onDelete(project.id));
  projectEl.appendChild(deleteBtn);

  return projectEl;
}


function createTodoElement(todo, onExpand, onDelete, onEdit) {
  const todoEl = document.createElement('div');
  todoEl.classList.add('todo-item');
  todoEl.style.borderLeft = `5px solid ${getPriorityColor(todo.priority)}`;

  const daysRemaining = getDaysRemaining(todo.dueDate);
  if (daysRemaining < 0) {
    todoEl.style.backgroundColor = '#f0f0f0'; // المهمة منتهية
  } else if (daysRemaining <= 2) {
    todoEl.style.backgroundColor = '#ffe5e5'; // المهمة قريبة جدًا
  }

  const title = document.createElement('span');
  title.textContent = `${todo.title} - ${formatDate(todo.dueDate)}`;
  todoEl.appendChild(title);

  const expandBtn = document.createElement('button');
  expandBtn.textContent = 'Details';
  expandBtn.addEventListener('click', () => onExpand(todo.id));
  todoEl.appendChild(expandBtn);

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => onEdit(todo.id));
  todoEl.appendChild(editBtn);

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => onDelete(todo.id));
  todoEl.appendChild(deleteBtn);

  return todoEl;
}


function renderProjects(projects, container, onSelect, onEdit, onDelete) {
  container.innerHTML = '';
  projects.forEach(project => {
    const el = createProjectElement(project, onSelect, onEdit, onDelete);
    container.appendChild(el);
  });
}


function renderTodos(todos, container, onExpand, onDelete, onEdit) {
  container.innerHTML = '';
  todos.forEach(todo => {
    const el = createTodoElement(todo, onExpand, onDelete, onEdit);
    container.appendChild(el);
  });
}

function renderTodoDetails(todo, container) {
  container.innerHTML = `
    <h3>${todo.title}</h3>
    <p><strong>Description:</strong> ${todo.description}</p>
    <p><strong>Due Date :</strong> ${formatDate(todo.dueDate)}</p>
    <p><strong>Time Remianing :</strong> ${getTimeRemaining(todo.dueDate)}</p>
    <p><strong>Priority:</strong> ${todo.priority}</p>
    <p><strong>Notes:</strong> ${todo.notes}</p>
    <p><strong>Checklist:</strong></p>
    <ul>
      ${todo.checklist.map(item => `<li>${item}</li>`).join('')}
    </ul>
    <p><strong>الحالة:</strong> ${todo.completed ? 'Completed' : 'Not Completed'}</p>
  `;
}

function getPriorityColor(priority) {
  switch (priority) {
    case 'high': return 'red';
    case 'medium': return 'orange';
    case 'low': return 'green';
    default: return 'gray';
  }
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return format(date, 'dd MMMM yyyy', { locale: ar });
}

function getTimeRemaining(dueDate) {
  const date = new Date(dueDate);
  return formatDistanceToNow(date, { locale: ar, addSuffix: true });
}

function getDaysRemaining(dueDate) {
  const now = new Date();
  const due = new Date(dueDate);
  const diff = due - now;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export {
  renderProjects,
  renderTodos,
  renderTodoDetails,
  getDaysRemaining
};

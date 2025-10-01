import './style.css';
import { ProjectManager } from './modules/projectManager.js';
import { loadFromLocalStorage, saveToLocalStorage } from './modules/storage.js';
import {
  renderProjects,
  renderTodos,
  renderTodoDetails,
  getDaysRemaining
} from './modules/ui.js';
// عناصر DOM
const projectListContainer = document.getElementById('project-list');
const todoListContainer = document.getElementById('todo-list');
const todoDetailsContainer = document.getElementById('todo-details');
const addProjectForm = document.getElementById('add-project-form');
const addTodoForm = document.getElementById('add-todo-form');
const filterSelect = document.getElementById('todo-filter');
const prioritySelect = document.getElementById('priority-filter');



// تحميل البيانات
let projectManager = loadFromLocalStorage();
let currentProjectId = projectManager.getAllProjects()[0]?.id || null;

// عرض المشاريع
renderProjects(
  projectManager.getAllProjects(),
  projectListContainer,
  handleProjectSelect,
  handleProjectEdit,
  handleProjectDelete
);

// عرض المهام للمشروع الحالي
if (currentProjectId) {
  renderFilteredTodos();
}

// التعامل مع اختيار مشروع
function handleProjectSelect(projectId) {
  currentProjectId = projectId;
  renderFilteredTodos();
  todoDetailsContainer.innerHTML = '';
}

// تعديل اسم المشروع
function handleProjectEdit(projectId) {
  const project = projectManager.getProject(projectId);
  const newName = prompt('Add new name to Project:', project.name);
  if (newName && newName.trim()) {
    project.name = newName.trim();
    saveToLocalStorage(projectManager);
    renderProjects(
      projectManager.getAllProjects(),
      projectListContainer,
      handleProjectSelect,
      handleProjectEdit,
      handleProjectDelete
    );
  }
}

// حذف المشروع
function handleProjectDelete(projectId) {
  const confirmDelete = confirm('are you sure ,you will lose all tasks');
  if (confirmDelete) {
    projectManager.removeProject(projectId);
    saveToLocalStorage(projectManager);

    const allProjects = projectManager.getAllProjects();
    currentProjectId = allProjects[0]?.id || null;

    renderProjects(allProjects, projectListContainer, handleProjectSelect, handleProjectEdit, handleProjectDelete);
    renderFilteredTodos();
    todoDetailsContainer.innerHTML = '';
  }
}

// التعامل مع توسيع مهمة
function handleTodoExpand(todoId) {
  const project = projectManager.getProject(currentProjectId);
  const todo = project.getTodo(todoId);
  renderTodoDetails(todo, todoDetailsContainer);
}

// التعامل مع حذف مهمة
function handleTodoDelete(todoId) {
  projectManager.removeTodoFromProject(currentProjectId, todoId);
  saveToLocalStorage(projectManager);
  renderFilteredTodos();
  todoDetailsContainer.innerHTML = '';
}

// التعامل مع تعديل مهمة
function handleTodoEdit(todoId) {
  const project = projectManager.getProject(currentProjectId);
  const todo = project.getTodo(todoId);

  const form = addTodoForm;
  form.elements['todo-title'].value = todo.title;
  form.elements['todo-description'].value = todo.description;
  form.elements['todo-dueDate'].value = todo.dueDate;
  form.elements['todo-priority'].value = todo.priority;
  form.elements['todo-notes'].value = todo.notes;

  form.dataset.editingTodoId = todoId;
}

// إضافة مشروع جديد
addProjectForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = e.target.elements['project-name'].value.trim();
  if (name) {
    projectManager.addProject(name);
    saveToLocalStorage(projectManager);
    renderProjects(projectManager.getAllProjects(), projectListContainer, handleProjectSelect);
    e.target.reset();
  }
});

// إضافة أو تعديل مهمة
addTodoForm.addEventListener('submit', e => {
  e.preventDefault();

  const data = {
    title: e.target.elements['todo-title'].value.trim(),
    description: e.target.elements['todo-description'].value.trim(),
    dueDate: e.target.elements['todo-dueDate'].value,
    priority: e.target.elements['todo-priority'].value,
    notes: e.target.elements['todo-notes'].value.trim(),
    checklist: []
  };

  const editingId = e.target.dataset.editingTodoId;

  if (editingId) {
    projectManager.updateTodoInProject(currentProjectId, Number(editingId), data);
    delete e.target.dataset.editingTodoId;
  } else {
    projectManager.addTodoToProject(currentProjectId, data);
  }

  saveToLocalStorage(projectManager);
  renderFilteredTodos();
  e.target.reset();
  todoDetailsContainer.innerHTML = '';
});

// فلترة المهام حسب التاريخ
filterSelect.addEventListener('change', () => {
  renderFilteredTodos();
});

filterSelect.addEventListener('change', () => {
  renderFilteredTodos();
});



function renderFilteredTodos() {
  const project = projectManager.getProject(currentProjectId);
  const filter = filterSelect.value;

  let filteredTodos = project.todos;

  if (filter === 'upcoming') {
    filteredTodos = filteredTodos.filter(todo => {
      const days = getDaysRemaining(todo.dueDate);
      return days >= 0 && days <= 2;
    });
  } else if (filter === 'expired') {
    filteredTodos = filteredTodos.filter(todo => getDaysRemaining(todo.dueDate) < 0);
  }

  renderTodos(filteredTodos, todoListContainer, handleTodoExpand, handleTodoDelete, handleTodoEdit);
}

// storage.js
import { ProjectManager, Project, Todo } from './projectManager.js';

const STORAGE_KEY = 'todoAppProjects';

function saveToLocalStorage(projectManager) {
  const rawData = projectManager.getAllProjects().map(project => ({
    id: project.id,
    name: project.name,
    todos: project.todos.map(todo => ({
      id: todo.id,
      title: todo.title,
      description: todo.description,
      dueDate: todo.dueDate,
      priority: todo.priority,
      notes: todo.notes,
      checklist: todo.checklist,
      completed: todo.completed
    }))
  }));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(rawData));
}

function loadFromLocalStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return new ProjectManager();

  const rawProjects = JSON.parse(data);
  const projectManager = new ProjectManager();

  // إزالة المشروع الافتراضي المكرر
  projectManager.projects = [];

  rawProjects.forEach(p => {
    const project = new Project(p.name);
    project.id = p.id;

    project.todos = p.todos.map(t => {
      const todo = new Todo(
        t.title,
        t.description,
        t.dueDate,
        t.priority,
        t.notes,
        t.checklist
      );
      todo.id = t.id;
      todo.completed = t.completed;
      return todo;
    });

    projectManager.projects.push(project);
  });

  return projectManager;
}

export { saveToLocalStorage, loadFromLocalStorage };

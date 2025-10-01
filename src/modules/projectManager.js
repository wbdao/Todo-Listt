// projectManager.js

class Todo {
  constructor(title, description, dueDate, priority, notes = '', checklist = []) {
    this.id = Date.now();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
    this.checklist = checklist;
    this.completed = false;
  }

  toggleComplete() {
    this.completed = !this.completed;
  }

  update(details) {
    Object.assign(this, details);
  }
}

class Project {
  constructor(name) {
    this.id = Date.now();
    this.name = name;
    this.todos = [];
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  removeTodo(todoId) {
    this.todos = this.todos.filter(todo => todo.id !== todoId);
  }

  getTodo(todoId) {
    return this.todos.find(todo => todo.id === todoId);
  }
}

class ProjectManager {
  constructor() {
    this.projects = [];
    this.defaultProject = new Project('Default');
    this.projects.push(this.defaultProject);
  }

  addProject(name) {
    const project = new Project(name);
    this.projects.push(project);
    return project;
  }

  removeProject(projectId) {
    this.projects = this.projects.filter(p => p.id !== projectId);
  }

  getProject(projectId) {
    return this.projects.find(p => p.id === projectId);
  }

  getAllProjects() {
    return this.projects;
  }

addTodoToProject(projectId, todoData) {
    const project = this.getProject(projectId);
    if (!project) return null;
    const todo = new Todo(
        todoData.title,
        todoData.description,
        todoData.dueDate,
        todoData.priority,
        todoData.notes,
        todoData.checklist
    );
    project.addTodo(todo);
    return todo;
  }

  removeTodoFromProject(projectId, todoId) {
    const project = this.getProject(projectId);
    if (project) {
      project.removeTodo(todoId);
    }
  }

  updateTodoInProject(projectId, todoId, updatedData) {
    const project = this.getProject(projectId);
    if (project) {
      const todo = project.getTodo(todoId);
      if (todo) {
        todo.update(updatedData);
      }
    }
  }
}

export { ProjectManager, Project, Todo };

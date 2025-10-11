
# ToDo List App

A responsive and modular task management application built by Abdallah using **JavaScript**, **Webpack**, and **localStorage**.

## 🚀 Features

- ✅ Create, edit, delete tasks
- 📁 Organize tasks into multiple projects
- 📅 Filter tasks by due date and priority via sidebar
- ✔️ Mark tasks as completed
- 🖊️ Edit project names and delete projects
- 🧩 Modular architecture with separation of logic and UI
- 💾 Persistent storage using localStorage
- 📱 Responsive design with mobile-friendly layout
- 🪟 Modal-based task input for clean interface

## 🧱 Technologies Used

- JavaScript (ES6 Modules)
- Webpack
- HTML & CSS
- date-fns (for date formatting)
- localStorage API

## 📦 Project Structure

```
src/
├── main.js
├── style.css
├── modules/
│   ├── projectManager.js
│   ├── storage.js
│   └── ui.js
public/
├── index.html
```

## 🛠️ Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/todo-app.git
   cd todo-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm start
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🌐 Deployment

You can deploy the `dist/` folder to GitHub Pages or any static hosting service.

## 📄 License

This project is licensed under the MIT License.

# Employee Management System (EMS)

A frontend Employee Management System built with **React 19** and **Tailwind CSS 4**, where an Admin can create and assign tasks to employees, and employees can accept, complete, or fail their assigned tasks — all through a clean, responsive dashboard with dark/light theme support.

## ✨ Features

- **Role-based Authentication**
  - Single login screen for both Admin and Employees
  - Admin login with hardcoded credentials
  - Employee login validated against stored employee records
  - Session persistence using `localStorage` (stays logged in on refresh)

- **Admin Dashboard**
  - Create new tasks and assign them to any employee by name
  - View a summary table of all employees with their New / Active / Completed / Failed task counts

- **Employee Dashboard**
  - Personalized greeting and task overview
  - Task counters for New, Active, Completed, and Failed tasks
  - Horizontally scrollable task board showing task cards by status
  - Accept new tasks (moves task from "New" → "Active")
  - Mark active tasks as "Completed" or "Failed"

- **Task Lifecycle**
  - Each task moves through: `New → Active → Completed / Failed`
  - Task cards display title, description, category, and due date, color-coded by status

- **Theming**
  - Dark mode / light mode toggle, persisted across sessions via `localStorage`

- **Notifications**
  - Toast notifications (via `react-toastify`) for login, logout, task assignment, task acceptance, task completion, and errors

- **Data Persistence**
  - Uses browser `localStorage` to persist employees, admin, and task data — no backend required

## 🛠️ Tech Stack

- **React 19** — UI library
- **Vite** — build tool and dev server
- **Tailwind CSS 4** — utility-first styling
- **React Toastify** — toast notifications
- **React Context API** — global state for authentication and theme
- **ESLint** — code linting

## 📁 Project Structure

```
src/
├── main.jsx                  # App entry point
├── App.jsx                   # Root component & login/session logic
├── App.css / index.css       # Global styles
├── utils/
│   └── localStorage.jsx      # Seed data & localStorage helpers
├── context/
│   ├── AuthProvider.jsx      # Auth & employee data context
│   └── ThemeContext.jsx      # Dark/light theme context
└── components/
    ├── Auth/
    │   └── Login.jsx
    ├── Dashboard/
    │   ├── AdminDashboard.jsx
    │   └── EmployeeDashboard.jsx
    ├── other/
    │   ├── Header.jsx
    │   ├── AllTask.jsx
    │   ├── CreateTask.jsx
    │   └── TaskListNumbers.jsx
    └── TaskList/
        ├── TaskList.jsx
        ├── NewTask.jsx
        ├── AcceptTask.jsx
        ├── CompleteTask.jsx
        └── FailedTask.jsx
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/employee-management-system.git

# Navigate into the project
cd employee-management-system

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

## 🔐 Demo Credentials

**Admin**
- Email: `admin@example.com`
- Password: `123`

**Employee** (example)
- Email: `e@e.com`
- Password: `123`

> Additional demo employees are pre-seeded in `src/utils/localStorage.jsx`.

## 📌 Notes

- This is a **frontend-only** project — all data is stored in the browser's `localStorage`, so data will reset if storage is cleared.
- Built as a learning/demo project to practice React state management, Context API, and Tailwind CSS.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

 # Task Manager Frontend
 
 React + Vite frontend for the Task Manager project.
 
 ## Tech Stack
 - **Framework**: React 19 + Vite 7
 - **Styling**: Tailwind CSS v4
 - **State**: Zustand
 - **HTTP**: Axios
 
 ## Prerequisites
 - Node.js 18+
 - Backend running at `http://localhost:8000` (default)
 
 ## Install & Run
 ```
 # from frontend/
 npm install
 
 # development
 npm run dev
 
 # production build
 npm run build
 
 # preview production build
 npm run preview
 ```
 
 ## API Configuration
 - Current API base URLs are hardcoded in:
   - `src/api/tasks.js` → `http://localhost:8000/api/v1/tasks`
   - `src/api/categories.js` → `http://localhost:8000/api/v1/categories`
 - Ensure the backend is running locally on the same port, or update these BASE URLs as needed.
 
 ## Project Structure
 ```
 frontend/
   src/
     main.jsx           # App bootstrap
     App.jsx            # Root app & routes/views
     index.css          # Tailwind entry
     api/               # Axios wrappers (tasks, categories)
     components/        # UI components
     store/             # Zustand store(s)
   index.html
   vite.config.js
 ```
 
 ## Scripts
 - `dev` – Start Vite dev server
 - `build` – Build for production
 - `preview` – Preview the production build
 - `lint` – Run ESLint
 
 ## Notes
 - Tailwind v4 is configured via `@tailwindcss/vite` and `index.css`.
 - If you prefer environment-based API URLs, migrate BASE to `import.meta.env` (e.g., `VITE_API_BASE`).
 

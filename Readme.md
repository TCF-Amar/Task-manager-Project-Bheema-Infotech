# 🚀 Task Manager Application  
Full-stack Task Manager application built using **Node.js + Express + MongoDB (Backend)** and **React + Zustand + Tailwind (Frontend)**.

Users can create categories, add tasks, edit tasks, delete tasks, search tasks, filter tasks, and manage task status easily.

---

# 📌 Features

### 🟦 Frontend  
- Add / Edit / Delete Tasks  
- Add / Delete Categories  
- Filter tasks by category  
- Search tasks  
- Filter by Pending / Completed  
- Zustand global state  
- Tailwind modern UI  
- Modal based Add/Edit Task  
- Clean professional layout  

### 🟩 Backend  
- CRUD for Categories  
- CRUD for Tasks  
- Filtering support  
- Search support  
- Toggle task completion  
- Mongoose models  
- Express REST API  

---

# 🛠 Tech Stack

### **Frontend**
- React (Vite)
- Tailwind CSS
- Zustand
- Axios

### **Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- CORS
- Dotenv

---
```
# .env
PORT = 8000
MONGODB_URI = mongodb://localhost:27017/<DatabaseName>
```


---

# ⚙️ Installation Guide

## 🔹Clone Repository
```bash
git clone https://github.com/TCF-Amar/Task-manager-Project-Bheema-Infotech.git
cd Task-manager-Project-Bheema-Infotech
```

### Backend Setup
```bash
# Install dependencies
cd backend
npm install

# Start the backend server
npm run dev
```

### Category Routes
Base: `/api/v1/categories`
- POST `/` – Create category
- GET `/` – Get all categories
- GET `/:id` – Get category
- PUT `/:id` – Update category
- DELETE `/:id` – Delete category

### Task Routes
Base: `/api/v1/tasks`
- POST `/` – Create task
- GET `/` – Get all tasks
- GET `/:id` – Get task
- PUT `/:id` – Update task
- DELETE `/:id` – Delete task


### API Base URL
http://localhost:8000/api/v1


### Frontend Setup
```bash
# Install dependencies
cd frontend
npm install

# Start the frontend server
npm run dev
```

---

## Additional Docs
- Backend details: `backend/README.md`
- Frontend details: `frontend/README.md`


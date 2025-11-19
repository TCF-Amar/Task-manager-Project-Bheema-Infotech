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
- Fetch API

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
MONGO_URL = mongodb://localhost:27017/<DataBase>
```


---

# ⚙️ Installation Guide

## 🔹Clone Repository
```bash
git clone https://github.com/TCF-Amar/Task-manager-Project-Bheema-Infotech.git
cd project
```

### Backend Setup
```bash
# Install dependencies
cd backend
npm install

# Start the backend server
npm run dev
```

```
| Category Routes
| Method	| Endpoint      	| Description
| POST	    | /categories	    | Create category
| GET	    | /categories	    | Get all categories
| GET	    | /categories/:id	| Get category
| PUT	    | /categories/:id	| Update category
| DELETE	| /categories/:id	| Delete category
```

```
| Task Routes
| Method	| Endpoint               | Description
| POST	    | /tasks	             | Create task
| GET	    | /tasks	             | Get all tasks
| GET	    | /tasks/:id	         | Get task
| PUT	    | /tasks/:id	         | Update task
| DELETE	| /tasks/:id	         | Delete task
```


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





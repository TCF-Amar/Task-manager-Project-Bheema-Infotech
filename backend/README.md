# Task Manager Backend (Node.js + Express + MongoDB)

This is the backend API for the **Task Manager App**.  
It provides full CRUD operations for **Categories** and **Tasks**, including filtering and search features.

---

##  Tech Stack
- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **CORS**
- **Dotenv**

---

##  Project Structure

backend/
├── controllers/  
│ ├── category.controller.js  
│ └── task.controller.js  
│
├── models/  
│         ├── category.model.js
│ └── task.model.js
│
├── routes/
│ ├── category.routes.js
│ └── task.routes.js
│
├── config/
│ └── db.js
│
├── .env
├── server.js
├── package.json

yaml
Copy code

---

##  Installation

### Clone Project
```bash
git clone <your-repo-url>
cd backend
Install Dependencies

npm install
🔧 Environment Variables
Create a .env file in the root:


PORT=8000
MONGO_URI=mongodb://localhost:27017/task_manager
▶️ Start Server

npm run dev 
or
npm start
Server will run on: http://localhost:8000

📌 API Base URL
http://localhost:8000/api/v1

 Category Routes
Method	Endpoint	Description
POST	/categories	Create category
GET	/categories	Get all categories
GET	/categories/:id	Get single category
PUT	/categories/:id	Update category
DELETE	/categories/:id	Delete category

Sample Category JSON


 Task Routes
Method	Endpoint	Description
POST	/tasks	Create task
GET	/tasks	Get all tasks
GET	/tasks/:id	Get single task
PUT	/tasks/:id	Update task
DELETE	/tasks/:id	Delete task
PATCH	/tasks/:id/toggle	Toggle completed


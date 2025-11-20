# Task Manager Backend

Express + MongoDB backend for the Task Manager project.

## Tech Stack
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express 5
- **Database**: MongoDB with Mongoose
- **Other**: CORS, cookie-parser, dotenv, nodemon (dev)

## Prerequisites
- Node.js 18+
- MongoDB connection string

## Environment Variables
Create a `.env` file in `backend/` with:

```
PORT=8000                # optional, defaults to 8000
MONGODB_URI=<your-mongodb-connection-string>
```

## Install & Run
```
# from backend/
npm install

# development (auto-reload)
npm run dev

# production
npm start
```
Server starts at: `http://localhost:<PORT>` (default 8000)

## API Base URL
All routes are prefixed with `/api/v1`.

## Resources

### Tasks
Base: `/api/v1/tasks`
- `POST /` – Create task
- `GET /` – List tasks
- `GET /:id` – Get task by id
- `PUT /:id` – Update task by id
- `DELETE /:id` – Delete task by id

### Categories
Base: `/api/v1/categories`
- `POST /` – Create category
- `GET /` – List categories
- `GET /:id` – Get category by id
- `PUT /:id` – Update category by id
- `DELETE /:id` – Delete category by id

## Project Structure
```
backend/
  src/
    index.js               # App entry, middleware, route mounting
    db/dbConnection.js     # Mongoose connection using MONGODB_URI
    routes/
      task.route.js        # /api/v1/tasks
      category.route.js    # /api/v1/categories
    controller/            # handlers (imported by routes)
    models/                # Mongoose schemas/models
```

## Notes
- CORS is enabled with `origin: true` and `credentials: true`.
- The app logs successful DB connection and server URL on startup.



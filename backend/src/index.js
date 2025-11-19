import "dotenv/config";
import connectDB from "./db/dbConnection.js";
import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 8000

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());



connectDB()
    .then(() => {
        console.log("✅ Connected to MongoDB Successfully");
        app.listen(PORT, () => {
            console.log(`🚀 Server running on: http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("❌ Failed to connect to MongoDB", error);
    });


import taskRoutes from "./routes/task.route.js"
import categoryRoutes from "./routes/category.route.js"

app.use("/api/v1/tasks",taskRoutes)
app.use("/api/v1/categories", categoryRoutes)



import { Router } from "express";
import {
  addTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  
} from "../controller/task.controller.js";


const router = Router()


router.route("/").post(addTask);
router.route("/").get(getTasks);
router.route("/:id").get(getTaskById)
router.route("/:id").put(updateTask);
router.route("/:id").delete(deleteTask);


export default router   
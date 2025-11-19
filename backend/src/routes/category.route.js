import { Router } from "express";
import {
    addCategory,
    getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controller/category.controller.js";

const router = Router();

router.route("/").post(addCategory)
router.route("/").get(getCategories)
router.route("/:id").get(getCategoryById)
router.route("/:id").put(updateCategory)
router.route("/:id").delete(deleteCategory)

export default router;
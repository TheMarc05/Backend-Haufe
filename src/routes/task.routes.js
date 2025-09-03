import { Router } from "express";
import { TaskController } from "../controllers/task.controller.js";
import {
  validateCreateTask,
  validateDeleteTask,
} from "../middlewares/validation.js";

const router = Router();

router.post("/tasks", validateCreateTask, TaskController.create);
router.patch("/tasks/:id", TaskController.update);
router.delete("/tasks/:id", validateDeleteTask, TaskController.delete);

export default router;

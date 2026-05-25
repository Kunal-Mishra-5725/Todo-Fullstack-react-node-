import { Router } from "express";
import { getTask, createTask, updateTask, deleteTask } from "../controllers/task.controllers.js";

const todoRouter = Router();

todoRouter.route('/').get(getTask).post(createTask);
todoRouter.route('/:id').put(updateTask).delete(deleteTask);

export { todoRouter };
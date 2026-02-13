import { Router } from "express";
import * as todoController from "../controllers/todo.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate, optionalAuth } from "../middlewares/auth.middleware.js";
import {
  createTodoSchema,
  updateTodoSchema,
  todoQuerySchema,
} from "../schemas/todo.schema.js";

// ===========================================
// Todo Routes
// ===========================================

const router = Router();

/**
 * Public routes (with optional authentication)
 * - GET /         List all todos (public, shows user's todos if authenticated)
 *
 * Protected routes (require authentication)
 * - GET /stats    Get todo statistics
 * - GET /:id      Get single todo
 * - POST /        Create a new todo
 * - PATCH /:id    Update a todo
 * - DELETE /:id   Delete a todo
 */

// Public: List todos (optionally filtered by user if authenticated)
router.get("/", optionalAuth, validate(todoQuerySchema, "query"), todoController.getTodos);

// Protected: Get statistics (must come before /:id to avoid conflict)
router.get("/stats", authenticate, todoController.getStats);

// Protected: Get single todo
router.get("/:id", authenticate, todoController.getTodoById);

// Protected: Create todo
router.post("/", authenticate, validate(createTodoSchema), todoController.createTodo);

// Protected: Update todo
router.patch("/:id", authenticate, validate(updateTodoSchema), todoController.updateTodo);

// Protected: Delete todo
router.delete("/:id", authenticate, todoController.deleteTodo);

export default router;

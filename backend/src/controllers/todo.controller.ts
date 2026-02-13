import { Request, Response, NextFunction } from "express";
import * as todoService from "../services/todo.service.js";
import { ApiResponse, PaginatedResponse, Todo, TodoStats } from "../types/index.js";
import { CreateTodoInput, UpdateTodoInput } from "../schemas/todo.schema.js";

// ===========================================
// Chapter 2: Todo Controller
// ===========================================

/**
 * Get all todos (public with optional auth)
 * GET /api/todos
 *
 * This is a REFERENCE IMPLEMENTATION - study this pattern for other controllers
 */
export const getTodos = async (
  req: Request,
  res: Response<PaginatedResponse<Todo>>,
  next: NextFunction,
): Promise<void> => {
  try {
    // 1. Get userId from authenticated user (may be undefined for public access)
    const userId = req.user?.userId;

    // 2. If no user, return empty array (public can see the endpoint exists)
    if (!userId) {
      res.json({
        success: true,
        data: [],
        pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
      });
      return;
    }

    // 3. Parse query parameters from query string
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const status = req.query.status as string | undefined;

    // 4. Call service layer (business logic is in service, not controller)
    const { todos, total } = await todoService.getTodos(userId, {
      page,
      limit,
      ...(status && { status: status as "PENDING" | "IN_PROGRESS" | "COMPLETED" }),
    });

    // 5. Return standardized response with pagination metadata
    res.json({
      success: true,
      data: todos,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    // 6. Pass errors to error handler middleware
    next(error);
  }
};

/**
 * Get todo statistics
 * GET /api/todos/stats
 */
export const getStats = async (
  req: Request,
  res: Response<ApiResponse<TodoStats>>,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const stats = await todoService.getStats(userId);

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single todo by ID
 * GET /api/todos/:id
 */
export const getTodoById = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const todoId = parseInt(req.params.id, 10);
    const todo = await todoService.getTodoById(todoId, userId);

    res.json({ success: true, data: todo });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new todo
 * POST /api/todos
 *
 * TODO: Implement this controller function
 *
 * Steps:
 * 1. Get userId from req.user (use req.user!.userId - the ! is safe because
 *    this route uses authenticate middleware)
 * 2. Get the validated todo data from req.body (already validated by middleware)
 * 3. Call todoService.createTodo(userId, req.body)
 * 4. Return 201 status with response: { success: true, data: todo, message: "Todo created successfully" }
 * 5. Wrap in try/catch and call next(error) on failure
 *
 * Hints:
 * - Use res.status(201).json(...) for created resources
 * - req.body is typed as CreateTodoInput thanks to the Request generic
 */
export const createTodo = async (
  req: Request<unknown, unknown, CreateTodoInput>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): Promise<void> => {
  // TODO: Implement following the pattern in getTodos
  // Available: req.user!.userId, req.body, todoService.createTodo, res, next
  void req; void res; // Remove this line when implementing

  next(new Error("Not implemented: createTodo controller"));
};

/**
 * Update a todo
 * PATCH /api/todos/:id
 *
 * TODO: Implement this controller function
 *
 * Steps:
 * 1. Get userId from req.user!.userId
 * 2. Parse todoId from req.params.id (use parseInt(req.params.id, 10))
 * 3. Get update data from req.body
 * 4. Call todoService.updateTodo(todoId, userId, req.body)
 * 5. Return response: { success: true, data: todo, message: "Todo updated successfully" }
 * 6. Wrap in try/catch and call next(error) on failure
 */
export const updateTodo = async (
  req: Request<{ id: string }, unknown, UpdateTodoInput>,
  res: Response<ApiResponse<Todo>>,
  next: NextFunction,
): Promise<void> => {
  // TODO: Implement following the pattern in getTodos
  // Available: req.user!.userId, req.params.id, req.body, todoService.updateTodo, res, next
  void req; void res; // Remove this line when implementing

  next(new Error("Not implemented: updateTodo controller"));
};

/**
 * Delete a todo
 * DELETE /api/todos/:id
 */
export const deleteTodo = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<null>>,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const todoId = parseInt(req.params.id, 10);
    await todoService.deleteTodo(todoId, userId);

    res.json({ success: true, data: null, message: "Todo deleted successfully" });
  } catch (error) {
    next(error);
  }
};

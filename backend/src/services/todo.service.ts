import { prisma } from "../lib/prisma.js";
import { CreateTodoDto, UpdateTodoDto, Todo, TodoQueryParams, TodoStats } from "../types/index.js";
import { ApiError } from "../middlewares/error.middleware.js";

// ===========================================
// Chapter 3: Implement Todo Service
// ===========================================
//
// ⚠️ SECURITY NOTE: Ownership Checks
// ------------------------------------------
// When querying data, ALWAYS include userId in your conditions
// to ensure users can only access their own data.
//
// ❌ INSECURE (anyone can access any todo):
//    prisma.todo.findUnique({ where: { id } })
//
// ✅ SECURE (only owner can access):
//    prisma.todo.findFirst({ where: { id, userId } })
//
// We use findFirst instead of findUnique because findUnique
// only works with @unique fields, and we need to check both id AND userId.
// ===========================================

/**
 * Get all todos for a user with pagination and filtering
 *
 * TODO: Implement using Prisma
 * 1. Build the where clause: { userId }
 *    - If params.status is provided, add: status: params.status
 * 2. Use prisma.todo.findMany() with where, skip, take, orderBy
 * 3. Use prisma.todo.count() to get total count
 * 4. Return { todos, total }
 *
 * Hints:
 * - skip = (page - 1) * limit
 * - take = limit
 * - orderBy: { createdAt: "desc" }
 * - Use Promise.all() to run findMany and count in parallel
 * - Include user relation: include: { user: { select: { id: true, name: true } } }
 */
export const getTodos = async (
  _userId: number,
  _params: TodoQueryParams,
): Promise<{ todos: Todo[]; total: number }> => {
  // TODO: Implement the query
  // Available: prisma, ApiError

  throw new Error("Not implemented: getTodos");
};

/**
 * Get a single todo by ID
 *
 * TODO: Implement using Prisma
 * 1. Use prisma.todo.findFirst() with where: { id, userId }
 * 2. Include user relation: include: { user: { select: { id: true, name: true } } }
 * 3. If not found, throw ApiError(404, "Todo not found")
 * 4. Return the todo
 *
 * Security: Always filter by userId to ensure users can only access their own todos
 */
export const getTodoById = async (
  _id: number,
  _userId: number,
): Promise<Todo> => {
  // TODO: Implement the query
  // Available: prisma, ApiError

  throw new Error("Not implemented: getTodoById");
};

/**
 * Create a new todo
 *
 * TODO: Implement using Prisma
 * 1. Use prisma.todo.create() with data: { ...data, userId }
 * 2. Include user relation: include: { user: { select: { id: true, name: true } } }
 * 3. Return the created todo
 */
export const createTodo = async (
  _userId: number,
  _data: CreateTodoDto,
): Promise<Todo> => {
  // TODO: Implement the creation
  // Available: prisma

  throw new Error("Not implemented: createTodo");
};

/**
 * Update a todo
 *
 * TODO: Implement using Prisma
 * 1. First verify the todo belongs to the user (use getTodoById)
 * 2. Use prisma.todo.update() with where: { id } and data
 * 3. Include user relation: include: { user: { select: { id: true, name: true } } }
 * 4. Return the updated todo
 */
export const updateTodo = async (
  _id: number,
  _userId: number,
  _data: UpdateTodoDto,
): Promise<Todo> => {
  // TODO: Implement the update
  // Available: prisma, getTodoById

  throw new Error("Not implemented: updateTodo");
};

/**
 * Delete a todo
 *
 * TODO: Implement using Prisma
 * 1. First verify the todo belongs to the user (use getTodoById)
 * 2. Use prisma.todo.delete() with where: { id }
 */
export const deleteTodo = async (
  _id: number,
  _userId: number,
): Promise<void> => {
  // TODO: Implement the deletion
  // Available: prisma, getTodoById

  throw new Error("Not implemented: deleteTodo");
};

/**
 * Get todo statistics for a user
 *
 * TODO: Implement using Prisma groupBy
 * 1. Use prisma.todo.groupBy() to count todos by status
 * 2. Transform the result into { total, pending, inProgress, completed }
 *
 * Hint:
 * const groups = await prisma.todo.groupBy({
 *   by: ["status"],
 *   where: { userId },
 *   _count: { status: true },
 * });
 */
export const getStats = async (_userId: number): Promise<TodoStats> => {
  // TODO: Implement statistics query
  // Available: prisma

  throw new Error("Not implemented: getStats");
};

// Re-export for use in implementations
export { prisma, ApiError };

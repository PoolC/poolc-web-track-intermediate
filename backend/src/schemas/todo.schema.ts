import { z } from "zod";

// ===========================================
// Chapter 2: Zod Validation Schemas for Todo
// ===========================================

/**
 * Schema for creating a new todo
 *
 * TODO: Enhance validation with the following rules:
 * - title: required, 1-100 characters, trimmed, with custom error messages
 * - description: optional, max 500 characters, trimmed
 *
 * Example of enhanced validation:
 *   title: z.string({ required_error: "Title is required" })
 *           .min(1, "Title cannot be empty")
 *           .max(100, "Title cannot exceed 100 characters")
 *           .trim()
 */
export const createTodoSchema = z.object({
  // TODO: Add .min(1), .max(100), .trim() and error messages
  title: z.string().min(1),
  description: z.string().max(500).optional(),
});

/**
 * Schema for updating a todo
 *
 * TODO: Enhance validation (similar to createTodoSchema but all fields optional)
 */
export const updateTodoSchema = z.object({
  // TODO: Add proper validation with error messages
  title: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
});

/**
 * Schema for todo query parameters (pagination, filtering)
 */
export const todoQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
});

// Type inference from schemas
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type TodoQueryInput = z.infer<typeof todoQuerySchema>;

import { z } from "zod";

// ===========================================
// Chapter 4: Zod Validation Schemas for Auth
// ===========================================

/**
 * Schema for user registration
 *
 * TODO: Enhance validation with best practices:
 * - email: valid format, normalized to lowercase, with custom error messages
 * - password: minimum 8 characters, with strength requirements (optional)
 * - name: 2-50 characters, trimmed
 *
 * Example of enhanced validation:
 *   email: z.string({ required_error: "Email is required" })
 *           .email("Invalid email format")
 *           .toLowerCase()    // Normalize email
 *           .trim()
 *
 *   password: z.string({ required_error: "Password is required" })
 *              .min(8, "Password must be at least 8 characters")
 *
 *   name: z.string({ required_error: "Name is required" })
 *          .min(2, "Name must be at least 2 characters")
 *          .max(50, "Name cannot exceed 50 characters")
 *          .trim()
 */
export const registerSchema = z.object({
  // TODO: Add custom error messages, .toLowerCase() for email, .trim() for name
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2).max(50),
});

/**
 * Schema for user login
 *
 * TODO: Add custom error messages and email normalization
 */
export const loginSchema = z.object({
  // TODO: Add .toLowerCase() for email consistency
  email: z.string().email(),
  password: z.string().min(1),
});

// Type inference from schemas
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

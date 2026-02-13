import { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";

// ===========================================
// Error Handling Middleware (Reference Implementation)
// Study this code and understand the patterns
// ===========================================

/**
 * Custom error class for API errors
 * Use this to throw errors with specific HTTP status codes
 *
 * Example: throw new ApiError(404, "Todo not found")
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * 404 Not Found handler
 * This middleware should be placed after all routes
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  res.status(404).json({
    success: false,
    error: `Cannot ${req.method} ${req.path}`,
  });
};

/**
 * Global error handler middleware
 *
 * This handler:
 * 1. Logs the error (in development mode)
 * 2. Handles ApiError instances with their status code
 * 3. Handles unknown errors with 500 status
 * 4. Does NOT expose error details in production
 */
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // Log error in development
  if (env.NODE_ENV !== "production") {
    console.error(err);
  }

  // Handle known API errors
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
    return;
  }

  // Handle unknown errors - don't expose details in production
  res.status(500).json({
    success: false,
    error:
      env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
};

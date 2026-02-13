import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

// ===========================================
// Chapter 2: Validation Middleware
// ===========================================

/**
 * Validation middleware factory
 * Creates a middleware that validates request data against a Zod schema
 *
 * TODO: Implement this middleware factory
 *
 * @param schema - Zod schema to validate against
 * @param source - Which part of the request to validate ('body' | 'query' | 'params')
 *
 * Example usage in routes:
 *   router.post("/", validate(createTodoSchema), controller.create);
 *   router.get("/", validate(querySchema, "query"), controller.list);
 *
 * ============================================
 * IMPLEMENTATION GUIDE (pseudo-code):
 * ============================================
 *
 * try {
 *   // Step 1: Parse and validate the data
 *   const data = schema.parse(req[source]);
 *
 *   // Step 2: Replace req.body with parsed data (for Zod transforms like .trim())
 *   // ⚠️ Express 5 NOTE: req.query is read-only (getter), so we can only
 *   // reassign req.body. For query validation, parsing alone is sufficient
 *   // since the controller reads directly from req.query.
 *   if (source === "body") {
 *     req.body = data;
 *   }
 *
 *   // Step 3: Continue to the next middleware/controller
 *   next();
 *
 * } catch (error) {
 *   // Step 4: Handle ZodError specifically
 *   if (error instanceof ZodError) {
 *     // Map Zod errors to our API format
 *     const details = error.errors.map((e) => ({
 *       field: e.path.join("."),  // e.g., ["user", "email"] -> "user.email"
 *       message: e.message,       // e.g., "Invalid email format"
 *     }));
 *
 *     // Return 400 Bad Request with validation errors
 *     res.status(400).json({
 *       success: false,
 *       error: "Validation failed",
 *       details,
 *     });
 *     return;  // Don't forget to return!
 *   }
 *
 *   // Step 5: For non-Zod errors, pass to error handler
 *   next(error);
 * }
 *
 * ============================================
 */
export const validate = (
  schema: ZodSchema,
  source: "body" | "query" | "params" = "body",
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: Implement validation logic following the pseudo-code above
    //
    // Delete everything below this line and implement the try/catch block
    // ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓

    // Suppress TypeScript warnings (remove when implementing)
    void schema;
    void source;
    void req;
    void res;
    void ZodError;

    // Placeholder: currently passes through without validation
    next();
  };
};

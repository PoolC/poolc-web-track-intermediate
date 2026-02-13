import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import todoRoutes from "./todo.routes.js";

const router = Router();

// Health check (public)
router.use("/health", healthRoutes);

// Auth routes (public)
router.use("/api/auth", authRoutes);

// Todo routes (protected)
router.use("/api/todos", todoRoutes);

export default router;

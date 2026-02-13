import express from "express";
import cors from "cors";
import helmet from "helmet";
import routes from "./routes/index.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";

// ===========================================
// Chapter 2: Set up Express application
// ===========================================

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use(routes);

// Error handling (must be after routes)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

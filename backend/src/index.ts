import app from "./app.js";
import { env } from "./config/env.js";

// ===========================================
// Chapter 1: Application entry point
// ===========================================

const startServer = (): void => {
  app.listen(env.PORT, () => {
    console.log(`Server is running on http://localhost:${env.PORT}`);
    console.log(`Health check: http://localhost:${env.PORT}/health`);
    console.log(`Environment: ${env.NODE_ENV}`);
  });
};

startServer();

import cors from "cors";
import express from "express";

function buildCorsOptions(corsOrigin = "http://localhost:5173") {
  const allowedOrigins = corsOrigin
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  return {
    origin(requestOrigin, callback) {
      if (!requestOrigin || allowedOrigins.includes("*") || allowedOrigins.includes(requestOrigin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
  };
}

/**
 * Build the Express application with CORS, JSON parsing, health check, and error handling.
 */
export function createApp({ db, corsOrigin = "http://localhost:5173" }) {
  if (!db) {
    throw new Error("A database instance is required to create the Express app.");
  }

  const app = express();
  app.locals.db = db;

  app.use(cors(buildCorsOptions(corsOrigin)));
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/health", (_req, res) => {
    try {
      db.prepare("SELECT 1").get();
      res.status(200).json({ status: "ok" });
    } catch {
      res.status(503).json({ error: "Database unavailable" });
    }
  });

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({ error: "Invalid JSON payload" });
    }
    const status = Number.isInteger(err.status) && err.status >= 400 ? err.status : 500;
    const message = status < 500 ? err.message : "Internal server error";
    return res.status(status).json({ error: message });
  });

  return app;
}

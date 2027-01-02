import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, "../..");

dotenv.config({ path: path.join(backendRoot, ".env") });

function parsePort(rawPort) {
  const port = Number(rawPort ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT value: ${rawPort}`);
  }
  return port;
}

function resolveDbPath(rawPath) {
  const target = (rawPath || "./data/lost-and-found.sqlite").trim();
  if (target === ":memory:") return target;
  return path.isAbsolute(target) ? target : path.resolve(backendRoot, target);
}

export const env = {
  port: parsePort(process.env.PORT),
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  dbPath: resolveDbPath(process.env.DB_PATH),
};

import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { initDatabase } from "./db/database.js";

const db = initDatabase(env.dbPath);
const app = createApp({ db, corsOrigin: env.corsOrigin });

const server = app.listen(env.port, () => {
  console.log(`Lost & Found API listening on http://localhost:${env.port}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

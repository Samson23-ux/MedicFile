import express from "express";
import { db } from "./prisma/db.js";
import { errorHandler } from "./middleware/error.js";
import { notFoundHandler } from "./middleware/notFound.js";
import usersRouter from "./routes/user.js";
import patientsRouter from "./routes/patient.js";
import sessionsRouter from "./routes/session.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to MedicFile" });
});

app.use("/api/v1", usersRouter);
app.use("/api/v1", patientsRouter);
app.use("/api/v1", sessionsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

const main = async () => {
  // --- STARTUP ---
  await db.connect();

  const server = app.listen("8000", () =>
    console.log("Listening on port 8000..."),
  );

  // --- SHUTDOWN ---

  let shuttingDown = false;

  const shutdown = async (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`${signal} received, shutting down`);

    server.close(async (err) => {
      try {
        await db.close();
      } finally {
        process.exit(err ? 1 : 0);
      }
    });

    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
};

main().catch((err) => {
  console.log(`Startup failed: ${err}`);
  process.exit(1);
});

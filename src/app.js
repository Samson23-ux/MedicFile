import express from "express";
import { errorHandler } from "./middleware/error.js";
import { notFoundHandler } from "./middleware/notFound.js";
import { usersRouter } from "./routes/user.js";
import { patientsRouter } from "./routes/patient.js";
import { sessionsRouter } from "./routes/session.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(notFoundHandler);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to MedicFile" });
});

app.use("/api/v1", usersRouter);
app.use("/api/v1", patientsRouter);
app.use("/api/v1", sessionsRouter);

app.use(errorHandler);

app.listen("8000", () => console.log("Listening on port 8000..."));

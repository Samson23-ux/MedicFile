import express from "express";
import { validateBody } from "../middleware/validation.js";
import { queryParams } from "../middleware/query.js";
import {
  SessionCreate,
  SessionUpdate,
  SessionResponse,
  SessionQueryParams,
} from "../schema/session.js";
import {
  authenticateToken,
  requireRoles,
  currentUser,
} from "../middleware/authentication.js";
import {
  getSession,
  getSessions,
  createSession,
  updateSession,
  deleteSession,
  getUserSession,
} from "../controller/session.js";

const router = express.Router();

router.get(
  "/sessions",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  queryParams(SessionQueryParams),
  getSessions,
);

router.get(
  "/sessions/me",
  authenticateToken,
  requireRoles(["user"]),
  currentUser,
  getUserSession,
);

router.get(
  "/sessions/:id",
  authenticateToken,
  requireRoles("doctor", "user"),
  currentUser,
  getSession,
);

router.post(
  "/sessions",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  validateBody(SessionCreate),
  createSession,
);

router.patch(
  "/sessions/:id",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  validateBody(SessionUpdate),
  updateSession,
);

router.delete(
  "/sessions/:id",
  authenticateToken,
  requireRoles("doctor"),
  currentUser,
  deleteSession,
);

export default router;

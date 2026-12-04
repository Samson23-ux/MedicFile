import { verifyToken } from "../core/security.js";
import { db } from "../prisma/db.js";
import {
  NotFoundError,
  AuthorizationError,
  AuthenticationError,
} from "../core/errors.js";

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    throw new AuthenticationError("TOKEN_MISSING", "User not authenticated");
  }

  const payload = await verifyToken(token);

  if (!payload) {
    throw new AuthenticationError(null, "User not authenticated");
  }

  req.payload = payload;
  next();
};

export const requireRoles =
  (...authorizedRoles) =>
  (req, res, next) => {
    if (!req.payload || !authorizedRoles.includes(req.payload.role)) {
      throw new AuthorizationError(null, "User not authorized");
    }

    next();
  };

export const currentUser = async (req, res, next) => {
  const { sub } = req.payload;
  const user = await db.orm.public.User.where({ id: sub }).first();

  if (!user) {
    throw new NotFoundError(null, "User not found");
  }

  req.user = user;
  next();
};

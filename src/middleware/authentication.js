import { AuthorizationError } from "../core/errors.js";
import { verifyToken } from "../core/security.js";
import { db } from "../prisma/db.js";
import { NotFoundError } from "../core/errors.js";

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  const token = authHeader && authHeader.split(" ")[1];
  const payload = await verifyToken(token);
  req.payload = payload;
  next();
};

export const requireRoles =
  (...authorizedRoles) =>
  (req, res, next) => {
    if (!req.payload || !authorizedRoles.includes(req.payload.role)) {
      throw new AuthorizationError(null, "User not authorized");
    }
  };

export const currentUser = async (req, res, next) => {
  const { userId } = req.payload;
  const user = await db.orm.public.User.where({ id: userId }).first();

  if (!user) {
    throw new NotFoundError(null, "User not found");
  }

  req.user = user;
};

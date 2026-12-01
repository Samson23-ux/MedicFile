import "dotenv/config";
import { jwtVerify, SignJWT, errors as jwtErrors } from "jose";
import { AuthenticationError } from "./errors.js";

const argon2 = require("argon2");

const secret = new TextEncoder().encode(process.env["TOKEN_SECRET"]);

export const createToken = async (userId, role) => {
  const token = await new SignJWT({ role: role })
    .setSubject(userId)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(process.env["TOKEN_EXPIRE"])
    .setIssuedAt()
    .sign(secret);

  return token;
};

export const verifyToken = async (token) => {
  try {
    if (!token) {
      throw new AuthenticationError("TOKEN_MISSING", "User not authenticated");
    }
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    if (typeof error === AuthenticationError) {
      throw error;
    }

    if (typeof error === jwtErrors.JWTExpired) {
      throw new AuthenticationError("TOKEN_EXPIRED", "User not authenticated");
    } else if (typeof error === jwtErrors.JWTInvalid) {
      throw new AuthenticationError("TOKEN_INVALID", "User not authenticated");
    }
  }
};

export const hashPassword = async (pwd) => {
  return await argon2.hash(pwd);
};

export const verifyPassword = async (hash, pwd) => {
  return await argon2.verify(hash, pwd);
};

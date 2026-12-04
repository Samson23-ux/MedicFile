import express from "express";
import { signIn, signUp } from "../controller/user.js";
import { UserCreate } from "../schema/user.js";
import { validateBody } from "../middleware/validation.js";

const router = express.Router();

router.post("/auth/sign-up", validateBody(UserCreate), signUp);

router.post("/auth/login", validateBody(UserCreate), signIn);

export default router;

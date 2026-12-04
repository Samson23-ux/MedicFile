import { db } from "../prisma/db.js";
import { hashPassword, createToken, verifyPassword } from "../core/security.js";
import {
  EntityExistsError,
  NotFoundError,
  CredentialsError,
  ServerError,
} from "../core/errors.js";
import { UserResponse, SignInResponse } from "../schema/user.js";
import { resPayload } from "../util.js";

export const signUp = async (req, res) => {
  const hashedPassword = await hashPassword(req.body.password);

  return await db.transaction(async (tx) => {
    try {
      const roleId = await tx.orm.public.Role.select("id")
        .where({ name: "user" })
        .first();

      const insertedUser = await tx.orm.public.User.createAll(
        [
          {
            roleId: roleId.id,
            email: req.body.email,
            hashedPassword: hashedPassword,
          },
        ],
        {
          onConflict: "skip",
          conflictOn: ["email"],
        },
      );

      if (insertedUser.length < 1) {
        throw new EntityExistsError(
          null,
          `User with email ${req.body.email} exists already`,
        );
      }

      await tx.orm.public.Patient.where({ email: req.body.email }).update({
        userId: insertedUser[0].id,
        updatedAt: new Date(),
      });

      return res
        .status(201)
        .json(
          resPayload(
            UserResponse.parse(insertedUser[0]),
            "User created successfully",
          ),
        );
    } catch (error) {
      if (error instanceof EntityExistsError) {
        throw error;
      }

      throw new ServerError(null, "Internal server error");
    }
  });
};

export const signIn = async (req, res) => {
  try {
    const user = await db.orm.public.User.select("id", "hashedPassword")
      .include("role", (r) => r.select("name"))
      .where({
        email: req.body.email,
      })
      .first();

    if (!user) {
      throw new CredentialsError(null, "Invalid credentials");
    }

    const isPasswordValid = await verifyPassword(
      user.hashedPassword,
      req.body.password,
    );

    if (!isPasswordValid) {
      throw new CredentialsError(null, "Invalid credentials");
    }

    const token = await createToken(user.id, user.role.name);

    res
      .status(201)
      .json(
        resPayload(
          SignInResponse.parse({ accessToken: token }),
          "Login completed successfully",
        ),
      );
  } catch (error) {
    if (error instanceof CredentialsError) {
      throw error;
    }

    throw new ServerError(null, "Internal server error");
  }
};

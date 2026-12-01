import * as z from "zod";

export const UserCreate = z.object({
  email: z.email(),
  password: z.string().min(8).max(128),
});

export const SignInResponse = z.object({ accessToken: z.string() });

export const UserResponse = z.object({
  id: z.uuid(),
  email: z.email(),
  roleId: z.uuid(),
  createdAt: z.date().transform((d) => d.toISOString()),
});

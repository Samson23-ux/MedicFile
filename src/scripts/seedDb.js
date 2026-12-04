import "dotenv/config";
import { db } from "../prisma/db.js";
import { hashPassword } from "../core/security.js";

const roles = [{ name: "doctor" }, { name: "user" }];

const addRoles = async () => {
  try {
    await db.connect();

    await db.orm.public.Role.createAll(roles, {
      onConflict: "skip",
      conflictOn: ["name"],
    });
  } catch (error) {
    console.log(`Error while creating roles ${error}`);
  } finally {
    await db.close();
  }
};

const addDoctor = async () => {
  try {
    await db.connect();

    const roleId = await db.orm.public.Role.select("id")
      .where({ name: "doctor" })
      .first();

    if (roleId) {
      await db.orm.public.User.createAll(
        [
          {
            roleId: roleId.id,
            email: process.env.DOCTOR_EMAIL,
            hashedPassword: await hashPassword(process.env.DOCTOR_PASSWORD),
          },
        ],
        {
          onConflict: "skip",
          conflictOn: ["email"],
        },
      );
    }
  } catch (error) {
    console.log(`Error while creating doctor ${error}`);
  } finally {
    await db.close();
  }
};

await addRoles();
await addDoctor();

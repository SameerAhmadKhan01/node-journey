import express from "express";
import { db } from "../db/index.js";
import { usersTable } from "../models/index.js";
import { eq } from "drizzle-orm";
import { hashPasswordWithSalt } from "../utils/hash.js";
import { getUserByEmail } from "../services/user.service.js";
import { signupPostRequestBodySchema } from "../validations/req.validation.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const validationResult = await signupPostRequestBodySchema.safeParseAsync(
    req.body,
  );

  if (validationResult.error) {
    return res.status(400).json({ error: validationResult.error.issues });
  }

  const { firstName, lastName, email, password } = validationResult.data;

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return res
      .status(400)
      .json({ error: `user with mail ${email} already exists` });
  }

  const { salt, password: hashedPassword } = hashPasswordWithSalt(password);

  const [user] = await db
    .insert(usersTable)
    .values({
      firstname: firstName,
      lastname: lastName,
      email,
      salt,
      password: hashedPassword,
    })
    .returning({ id: usersTable.id });

  return res.status(201).json({ data: { userId: user.id } });
});

export default router;

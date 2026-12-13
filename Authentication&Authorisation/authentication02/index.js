import express from "express";
import { usersTable, userSessions } from "./db/schema.js";
import jwt from "jsonwebtoken";
import adminRouter from './routes/admin.route.js'
import userRouter from "./routes/user.routes.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());

app.use(async (req, res, next) => {
  const tokenHeader = req.headers["authorization"];

  // Header authorisation : Bearer <TOKEN>
  try {
    if (!tokenHeader) return next();

    if (!tokenHeader.startsWith("Bearer"))
      return res
        .status(400)
        .json({ error: "authorisation header must start with bearer" });

    const token = tokenHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    next();
  }
});

app.use("/user", userRouter);

app.use('/admin' , adminRouter);

app.get("/", (req, res) => {
  return res.json({ status: "Server is Up and running" });
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT : ${PORT}`);
});

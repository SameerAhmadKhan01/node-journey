import express from "express";
import userRouter from "./routes/user.route.js";
import { authenticationMiddleware } from "./middleware/auth.middleware.js";

const PORT = process.env.PORT ?? 8000;

const app = express();

app.use(authenticationMiddleware);

app.use(express.json());

app.use("/user", userRouter);

app.listen(PORT, () => console.log(`app is up and running on PORT ${PORT}`));

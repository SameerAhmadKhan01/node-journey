import express from "express";
import "dotenv/config";
import userRouter from './routes/user.routes.js'
import { connectMongoDB } from "./connection.js";
import { authMiddleware } from "./middleware/auth.middleware.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

connectMongoDB(process.env.MONGODB_URL).then(() =>
  console.log("MongoDB is connected"),
);

app.use(authMiddleware);

app.use(express.json());

app.use('/user',userRouter);

app.listen(PORT, () => {
  console.log("Server is up and running on PORT : 8000");
});

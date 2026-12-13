import express from "express";
import adminRouter from './routes/admin.route.js'
import userRouter from "./routes/user.routes.js";
import {authenticatoinMiddleware} from './middleware/auth.middleware.js'


const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());

app.use(authenticatoinMiddleware)

app.use("/user", userRouter);

app.use('/admin' , adminRouter);

app.get("/", (req, res) => {
  return res.json({ status: "Server is Up and running" });
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT : ${PORT}`);
});



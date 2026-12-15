import express from "express";
import "dotenv/config";
import { connectMongoDB } from "./connection.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

connectMongoDB(process.env.MONGODB_URL).then(() =>
  console.log("MongoDB is connected"),
);

app.listen(PORT, () => {
  console.log("Server is up and running on PORT : 8000");
});

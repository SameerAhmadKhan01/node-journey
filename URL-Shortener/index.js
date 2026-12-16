import express from "express";

const PORT = process.env.PORT ?? 8000;

const app = express();

app.listen(PORT, () => console.log(`app is up and running on PORT ${PORT}`));


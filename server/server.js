import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import UserRoute from "./routes/user.routes.js";
dotenv.config();

const {
  MONGODB_URL,
  PORT_SERVER,
  FRONT_END_URL,
  MONGODB_USERNAME,
  MONGODB_PASSWORD,
} = process.env;

const app = express();

app.use(express.json());
app.use(
  cors({
    credentials: true,
  })
);

mongoose
  .connect(MONGODB_URL, {
    auth: {
      username: MONGODB_USERNAME,
      password: MONGODB_PASSWORD,
    },
    authSource: "admin",
  })
  .then(() => console.log("Connected to MongoDB", MONGODB_URL))
  .catch((err) => console.error("Could not connect to MongoDB...", err));

app.listen(PORT_SERVER, () => {
  console.log(`Server is running on port ${PORT_SERVER}`);
});

app.get("/", (req, res) => {
  res.send(`<h1>Home</h1>`);
});

app.use("/", UserRoute);

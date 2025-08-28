import express from "express";
import { login, signup, verify } from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/verify", isAuthenticated, verify);

export default router;

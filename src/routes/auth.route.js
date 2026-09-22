import express from "express";
import {
  deleteUser,
  login,
  logout,
  register,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.post("/logout", authMiddleware, logout);

router.delete("/deleteUser", authMiddleware, deleteUser);

export default router;

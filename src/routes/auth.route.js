import express from "express";
import {
  deleteUser,
  getUserData,
  login,
  logout,
  refreshAccessToken,
  register,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { validateRequest } from "../middleware/validate.middleware";
import { addUserSchema, userLoginSchema } from "../validators/user.validator";
import { upload } from "../middleware/multer.middleware";

const router = express.Router();

router.post(
  "/register",
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
  ]),
  validateRequest(addUserSchema),
  register,
);

router.get("/getUserData", authMiddleware, getUserData);

router.post("/login", validateRequest(userLoginSchema), login);

router.post("/logout", authMiddleware, logout);

router.delete("/deleteUser", authMiddleware, deleteUser);

router.post("/refreshAccessToken", refreshAccessToken);

export default router;

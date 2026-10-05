import jwt from "jsonwebtoken";
import ApiError from "./apiError";
import { prisma } from "../config/db";
import { User } from "../models/user.model";

export const generateToken = async (userId, res) => {
  const payload = { id: userId };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });
  return token;
};

export const generateRefreshToken = async (userId, res) => {
  const payload = { id: userId };

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.REFRESH_EXPIRES_IN || "7d",
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 20 * 24 * 60 * 60 * 1000, // 20 days
  });
  return refreshToken;
};

export const generateAccessRefreshTokens = async (userId, res) => {
  try {
    const accessToken = await generateToken(userId, res);
    const refreshToken = await generateRefreshToken(userId, res);

    // await prisma.user.update({
    //   where: { id: userId },
    //   data: { refreshToken },
    // });

    // ------------------------- For mongoDb ---------------------
    await User.findByIdAndUpdate(userId, { refreshToken });
    // ------------------------------------------------------------

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "Error Setting tokens");
  }
};

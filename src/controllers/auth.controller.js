import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";

import { generateAccessRefreshTokens } from "../utils/generateToken";
import { uploadToCloudinary } from "../utils/cloudinary";
import ApiResponse from "../utils/apiResponse";
import { User } from "../models/user.model";
import ApiError from "../utils/apiError";
import { prisma } from "../config/db";

const getUserData = async (req, res) => {
  const userId = req.user._id ?? req.user.id;

  // const user = await prisma.user.findUnique({
  //   where: { id: userId },
  // });

  // ------------------------- For mongoDb ---------------------
  const user = await User.findById(userId).select("-password");
  // ------------------------------------------------------------

  return res.status(200).json(new ApiResponse(200, { user }));
};

const register = async (req, res) => {
  const { userName, email, password } = req.body;

  // return;

  // const userExist = await prisma.user.findUnique({
  //   where: { email: email },
  // });

  // ------------------------- For mongoDb ---------------------
  const userExist = await User.findOne({ email });
  // ------------------------------------------------------------

  if (userExist) {
    throw new ApiError(409, "User already exist");

    // we can throw error in this way also
    // return res.status(409).json({ error: "User already exist" });
  }

  // Upload avatar

  const avatarLocalPath = req.files?.avatar?.[0]?.path;

  let avatar = {};
  if (avatarLocalPath) {
    avatar = await uploadToCloudinary(avatarLocalPath);
  }

  // Hash Password
  const salt = await bcryptjs.genSalt(10);
  const hashedPassword = await bcryptjs.hash(password, salt);

  const userData = {
    userName,
    email,
    password: hashedPassword,
    avatar: avatar.url ?? "",
  };

  // Create User

  // const user = await prisma.user.create({ data: userData });

  // ------------------------- For mongoDb ---------------------
  const user = await User.create(userData);
  // ------------------------------------------------------------

  const userId = user._id ?? user.id;

  const { accessToken, refreshToken } = await generateAccessRefreshTokens(
    userId,
    res,
  );

  res.status(201).json({
    status: "success",
    data: {
      user: {
        id: user.id,
        email: user.email,
        userName: user.userName,
        avatar: user.avatar,
      },
      accessToken,
      refreshToken,
    },
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  // const user = await prisma.user.findUnique({
  //   where: { email: email },
  // });

  // ------------------------- For mongoDb ---------------------
  const user = await User.findOne({ email: email });
  // ------------------------------------------------------------

  if (!user) {
    return res.status(401).json({ error: "Incorrect email or password!" });
  }

  const verifyPassword = await bcryptjs.compare(password, user.password);

  if (!verifyPassword) {
    return res.status(401).json({ error: "Incorrect email or password!" });
  }
  const userId = user._id ?? user.id;

  const { accessToken, refreshToken } = await generateAccessRefreshTokens(
    userId,
    res,
  );

  res.status(201).json({
    status: "success",
    data: {
      user: {
        id: user.id,
        email: user.email,
        userName: user.userName,
      },
      accessToken,
      refreshToken,
    },
  });
};

const logout = async (req, res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  };

  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);

  // ------------------------- For mongoDb ---------------------
  await User.findByIdAndUpdate(req.user._id, { refreshToken: null });
  // ------------------------------------------------------------

  res.status(200).json({
    message: "Logged out successfully!",
    status: "success",
  });
};

const deleteUser = async (req, res) => {
  try {
    // await prisma.user.delete({
    //   where: {
    //     id: req.user.id,
    //   },
    // });

    // ------------------------- For mongoDb ---------------------
    await User.findByIdAndDelete(req.user._id);
    // ------------------------------------------------------------

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    };

    res.clearCookie("accessToken", cookieOptions);
    res.clearCookie("refreshToken", cookieOptions);

    res.status(200).json({
      message: "Account deleted successfully!",
      status: "success",
    });
  } catch (error) {
    console.error("Delete user error:", error);

    return res.status(500).json({
      status: "error",
      message: "Unable to delete account",
    });
  }
};

const refreshAccessToken = async (req, res) => {
  let newRefreshToken;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    newRefreshToken = req.headers.authorization.split(" ")[1];
  } else if (req?.cookies?.refreshToken) {
    newRefreshToken = req.cookies.refreshToken;
  } else {
    newRefreshToken = req.body.refreshToken;
  }

  if (!newRefreshToken) {
    throw new ApiError(401, "Access token is also expired!");
  }

  try {
    const decoded = jwt.verify(newRefreshToken, process.env.JWT_REFRESH_SECRET);

    // const user = await prisma.user.findUnique({
    //   where: { id: decoded.id },
    // });

    // ------------------------- For mongoDb ---------------------
    const user = await User.findById(decoded.id);
    // ------------------------------------------------------------

    if (!user) {
      throw new ApiError(409, "User no longer exist!");
    }

    if (newRefreshToken !== user.refreshToken) {
      throw new ApiError(401, "Invalid token!");
    }
    const userId = user._id ?? user.id;
    const { accessToken, refreshToken } = await generateAccessRefreshTokens(
      userId,
      res,
    );
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { accessToken, refreshToken },
          "Access token refreshed!",
        ),
      );
  } catch (error) {
    return res.status(401).json({ error: error.message });
  }
};

export { register, login, logout, deleteUser, refreshAccessToken, getUserData };

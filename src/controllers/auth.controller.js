import { json } from "express";
import { prisma } from "../config/db";
import bcryptjs from "bcryptjs";
import { generateToken } from "../utils/generateToken";
import ErrorHandler from "../utils/error";

const register = async (req, res, next) => {
  const { userName, email, password } = req.body;

  const userExist = await prisma.user.findUnique({
    where: { email: email },
  });

  if (userExist) {
    return res.status(400).json({ error: "User already exist" });
    // return next(new ErrorHandler("User already exist", 400));
  }

  // Hash Password
  const salt = await bcryptjs.genSalt(10);
  const hashedPassword = await bcryptjs.hashSync(password, salt);

  // Create User

  const user = await prisma.user.create({
    data: {
      userName,
      email,
      password: hashedPassword,
    },
  });

  const token = await generateToken(userExist.id, res);

  res.status(201).json({
    status: "success",
    data: {
      user: {
        id: user.id,
        email: user.email,
        userName: user.userName,
      },
      token,
    },
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  console.log(" email, password", email, password);

  const user = await prisma.user.findUnique({
    where: { email: email },
  });

  if (!user) {
    return res.status(401).json({ error: "Incorrect email or password!" });
  }

  const verifyPassword = await bcryptjs.compare(password, user.password);

  if (!verifyPassword) {
    return res.status(401).json({ error: "Incorrect email or password!" });
  }

  const token = await generateToken(user.id, res);

  res.status(201).json({
    status: "success",
    data: {
      user: {
        id: user.id,
        email: user.email,
        userName: user.userName,
      },
      token,
    },
  });
};

const logout = async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expiresIn: new Date(0),
  });

  res.status(200).json({
    message: "Logged out successfully!",
    status: "success",
  });
};

const deleteUser = async (req, res) => {
  try {
    await prisma.user.delete({
      where: {
        id: req.user.id,
      },
    });

    res.cookie("jwt", "", {
      httpOnly: true,
      expiresIn: new Date(0),
    });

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

export { register, login, logout, deleteUser };

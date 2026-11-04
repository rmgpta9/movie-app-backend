import express from "express";
import { config } from "dotenv";
import cors from "cors";

import movieRoutes from "./routes/movie.route.js";
import authRoutes from "./routes/auth.route.js";
import watchlistRoutes from "./routes/watchlist.route.js";

import { disconnectMongo, mongoDb } from "./config/mongoDb.js";
import { connectDB, disconnectDB } from "./config/db.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";

config(); // Load environment variables from .env file

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

// Use the movie routes for the /movies endpoint

app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});

app.get("/", (req, res) => {
  res.send("True");
});

app.use("/auth", authRoutes);

app.use("/movies", movieRoutes);

app.use("/watchlist", watchlistRoutes);

app.use(errorMiddleware);

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB(); // Neon db with prisma
  mongoDb(); // MongoDB
});

// Handle unhandled promise rejections and uncaught exceptions
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);

  server.close(async () => {
    await Promise.all([disconnectDB(), disconnectMongo()]);
    process.exit(1); // Exit the process with an error code
  });
});

process.on("uncaughtException", (reason, promise) => {
  console.error("Unhandled Exception at:", promise, "reason:", reason);

  server.close(async () => {
    await Promise.all([disconnectDB(), disconnectMongo()]);
    process.exit(1); // Exit the process with an error code
  });
});

process.on("SIGTERM", (reason, promise) => {
  console.error("SIGTERM recieved. Shutting down, reason:", reason);

  server.close(async () => {
    await Promise.all([disconnectDB(), disconnectMongo()]);
    process.exit(0); // Exit the process with an error code
  });
});

// AUTH - signIn, signUp, signOut, forgotPassword, resetPassword, verifyEmail, refreshToken
// MOVIE - GET ALL MOVIES
// USER - PROFILE
// WATCHLIST - GET ALL WATCHLISTS, ADD TO WATCHLIST, REMOVE FROM WATCHLIST

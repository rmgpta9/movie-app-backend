import express from "express";
import { config } from "dotenv";

import movieRoutes from "./routes/movie.route.js";
import authRoutes from "./routes/auth.route.js";
import watchlistRoutes from "./routes/watchlist.route.js";

import { connectDB, disconnectDB } from "./config/db.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

config(); // Load environment variables from .env file
connectDB();

const app = express();

const PORT = process.env.PORT || 3000;
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});
// Middleware to parse JSON requests
app.use(express.json());

// Use the movie routes for the /movies endpoint
app.get("/", (req, res) => {
  res.send("True");
});

app.use("/auth", authRoutes);

app.use("/movies", movieRoutes);

app.use("/watchlist", watchlistRoutes);

app.use(errorMiddleware);

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Handle unhandled promise rejections and uncaught exceptions
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);

  server.close(async () => {
    disconnectDB();
    process.exit(1); // Exit the process with an error code
  });
});

process.on("uncaughtException", (reason, promise) => {
  console.error("Unhandled Exception at:", promise, "reason:", reason);

  server.close(async () => {
    disconnectDB();
    process.exit(1); // Exit the process with an error code
  });
});

process.on("SIGTERM", (reason, promise) => {
  console.error("SIGTERM recieved. Shutting down, reason:", reason);

  server.close(async () => {
    disconnectDB();
    process.exit(0); // Exit the process with an error code
  });
});

// AUTH - signIn, signUp, signOut, forgotPassword, resetPassword, verifyEmail, refreshToken
// MOVIE - GET ALL MOVIES
// USER - PROFILE
// WATCHLIST - GET ALL WATCHLISTS, ADD TO WATCHLIST, REMOVE FROM WATCHLIST

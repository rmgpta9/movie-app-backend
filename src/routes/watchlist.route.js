import express from "express";
import {
  addToWatchlist,
  deleteFromWatchlist,
  updateWatchlistItem,
} from "../controllers/watchlist.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { validateRequest } from "../middleware/validate.middleware";
import { addToWatchlistSchema } from "../validators/watchlist.validators";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateRequest(addToWatchlistSchema), addToWatchlist);

router.delete("/:id", deleteFromWatchlist);

router.patch("/:id", updateWatchlistItem);

export default router;

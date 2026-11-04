import express from "express";
import {
  addToWatchlist,
  deleteFromWatchlist,
  getUserWatchList,
  updateWatchlistItem,
} from "../controllers/watchlist.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { validateRequest } from "../middleware/validate.middleware";
import {
  addToWatchlistSchema,
  updateWatchlistSchema,
} from "../validators/watchlist.validators";
import { idParamSchema } from "../validators/common.validator";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateRequest(addToWatchlistSchema), addToWatchlist);

router.delete(
  "/:id",
  validateRequest(idParamSchema, "params"),
  deleteFromWatchlist,
);

router.patch(
  "/:id",
  validateRequest(idParamSchema, "params"),
  validateRequest(updateWatchlistSchema),
  updateWatchlistItem,
);

router.get("/", getUserWatchList);

export default router;

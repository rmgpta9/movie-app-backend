import express from "express";
import {
  addToMovies,
  deleteMovie,
  updateMovie,
} from "../controllers/movie.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import {
  addMovieSchema,
  updateMovieSchema,
} from "../validators/movie.validator";
import { validateRequest } from "../middleware/validate.middleware";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateRequest(addMovieSchema), addToMovies);

router.patch("/:id", validateRequest(updateMovieSchema), updateMovie);

router.delete("/:id", deleteMovie);

export default router;

import express from "express";
import {
  addToMovies,
  deleteMovie,
  getMovieById,
  getMovies,
  getUserMovies,
  updateMovie,
} from "../controllers/movie.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import {
  addMovieSchema,
  movieQuerySchema,
  updateMovieSchema,
} from "../validators/movie.validator";
import { idParamSchema } from "../validators/common.validator";
import { validateRequest } from "../middleware/validate.middleware";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateRequest(addMovieSchema), addToMovies);

router.patch(
  "/:id",
  validateRequest(idParamSchema, "params"),
  validateRequest(updateMovieSchema),
  updateMovie,
);

router.delete("/:id", validateRequest(idParamSchema, "params"), deleteMovie);

router.get("/getUserMovies", getUserMovies);

router.get("/:id", validateRequest(idParamSchema, "params"), getMovieById);

router.get("/", validateRequest(movieQuerySchema, "query"), getMovies);

export default router;

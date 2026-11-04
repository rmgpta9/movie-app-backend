import z from "zod";

const addMovieSchema = z.object({
  title: z.string("Title must be a string."),
  overview: z.string("Overview must be a string.").optional(),
  releaseYear: z.coerce
    .number()
    .int("ReleaseYear must be an integer")
    .positive("ReleaseYear must be greater than 0"),
  posterUrl: z.string("PosterUrl must be a string.").optional(),
  genres: z
    .array(z.string("Each genre must be a string."))
    .min(1, "At least one genre is required."),
  runtime: z.coerce
    .number()
    .int("Runtime must be an integer")
    .positive("Runtime must be greater than 0"),
});

const updateMovieSchema = z.object({
  title: z.string("Title must be a string.").optional(),
  overview: z.string("Overview must be a string.").optional(),
  releaseYear: z.coerce
    .number()
    .int("ReleaseYear must be an integer")
    .positive("ReleaseYear must be greater than 0")
    .optional(),
  posterUrl: z.string("PosterUrl must be a string.").optional(),
  genres: z
    .array(z.string("Each genre must be a string."))
    .min(1, "At least one genre is required.")
    .optional(),
});
const SORT_FIELDS = ["title", "releaseYear", "runtime", "createdAt"];

// GET /movies?page=1&limit=10&search=batman&genre=Action&sort=-releaseYear
const movieQuerySchema = z.object({
  page: z.coerce.number().int().min(1, "Page must be at least 1").default(1),
  limit: z.coerce
    .number()
    .int()
    .min(1, "Limit must be between 1-50")
    .max(50, "Limit must be between 1-50")
    .default(10),
  search: z.string().trim().max(100).optional(),
  genre: z.string().trim().max(50).optional(),
  sort: z
    .enum(
      SORT_FIELDS.flatMap((field) => [field, `-${field}`]),
      `Sort must be one of: ${SORT_FIELDS.join(", ")} (prefix with - for descending)`,
    )
    .default("-createdAt"),
});

export { addMovieSchema, updateMovieSchema, movieQuerySchema };

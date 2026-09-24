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
export { addMovieSchema, updateMovieSchema };

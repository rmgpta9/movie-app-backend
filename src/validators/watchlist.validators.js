import z from "zod";
import { databaseIdSchema } from "../utils/databaseIdSchema";

const addToWatchlistSchema = z.object({
  movieId: databaseIdSchema,
  status: z
    .enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
      error: () => ({
        message: "Status mut be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
      }),
    })
    .optional(),
  rating: z.coerce
    .number()
    .int("Rating must be an integer")
    .min(1, "Rating must be between 1-10")
    .max(10, "Rating must be between 1-10")
    .optional(),
  notes: z.string().optional(),
});

// Same fields as add (all optional already), but movieId can't be changed
const updateWatchlistSchema = addToWatchlistSchema.omit({ movieId: true });

export { addToWatchlistSchema, updateWatchlistSchema };

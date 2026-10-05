import mongoose from "mongoose";
import z from "zod";

export const databaseIdSchema = z
  .string()
  .refine(
    (value) =>
      z.string().uuid().safeParse(value).success ||
      mongoose.Types.ObjectId.isValid(value),
    {
      message: "Invalid ID",
    },
  );

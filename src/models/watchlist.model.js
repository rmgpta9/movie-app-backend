import mongoose, { Schema } from "mongoose";

const WatchlistItemSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  movieId: {
    type: Schema.Types.ObjectId,
    ref: "Movie",
    required: true,
  },
  status: {
    type: String,
    enum: ["PLANNED", "WATCHING", "COMPLETED", "DROPPED"],
    default: "PLANNED",
  },
  rating: {
    type: Number,
    min: 1,
    max: 10,
  },
  notes: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// WatchlistItemSchema.index(
//   { userId: 1, movieId: 1 },
//   { unique: true },
// );

// WatchlistItemSchema.index({
//   userId: 1,
//   createdAt: -1,
// });

export const WatchlistItem = mongoose.model(
  "WatchlistItem",
  WatchlistItemSchema,
);

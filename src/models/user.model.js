import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: ["Password is required"],
      trim: true,
    },
    avatar: {
      type: String,
      // required: true,
    },
    // watchListItems: [
    //   {
    //     type: Schema.Types.ObjectId,
    //     ref: "Watchlist",
    //   },
    // ],

    refreshToken: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model("User", userSchema);

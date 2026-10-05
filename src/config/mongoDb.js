import mongoose from "mongoose";
import { DB_NAME } from "../constants";

export const mongoDb = async () => {
  try {
    const mongo = await mongoose.connect(
      `${process.env.MONGODB_URL}/${DB_NAME}`,
    );
    console.log("Mongo connected");
  } catch (error) {
    console.log("Error connecting mongoDb", error);
    process.exit(1);
  }
};

export const disconnectMongo = async () => {
  await mongoose.disconnect();
};

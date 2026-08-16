import mongoose from "mongoose";
import { DATABASE_URL } from "./env.js";

export const connectDB = async () => {
  try {
    const db = await mongoose.connect(DATABASE_URL);
    console.log("Product Db connected");
  } catch (error) {
    console.log(error);
  }
};

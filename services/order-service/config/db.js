import mongoose from "mongoose"
import { DATABASE_URL } from "./env.js";


export const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB",DATABASE_URL);
        await mongoose.connect(DATABASE_URL);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error);
    }
}

import mongoose from 'mongoose';
import { DATABASE_URL } from './env.js';

export const connectDB = async () => {
  try {
    if (!DATABASE_URL) {
      throw new Error('DATABASE_URL is not defined in the environment variables');
    }
    const conn = await mongoose.connect(DATABASE_URL);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

/**
 * MongoDB connection using Mongoose.
 * Reads MONGO_URI from .env. Connects before server starts.
 * Logs success or error; process exits if connection fails.
 */

import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MongoDB connection error: MONGO_URI is not set in .env');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully');
    return conn;
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;

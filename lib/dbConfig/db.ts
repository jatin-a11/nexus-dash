import mongoose from 'mongoose';

/**
 * Global variable to cache the database connection.
 * Next.js hot-reloading mein baar-baar naye connections banane se rokta hai.
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

// Caching logic for performance & scalability
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export const connectDB = async () => {
  // Agar pehle se connection hai, toh usi ko return karo
  if (cached.conn) {
    return cached.conn;
  }

  // Naya connection initiate karo
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // Turant error throw karega agar connection fail ho
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log("✅ MongoDB Connected Successfully");
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error("❌ MongoDB Connection Error:", e);
    throw e;
  }

  return cached.conn;
};
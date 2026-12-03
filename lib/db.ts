import "server-only";
import mongoose from "mongoose";

/**
 * Reusable MongoDB connection.
 *
 * The connection promise is cached on `globalThis` so hot reloads in
 * development and repeated calls in production reuse one connection pool.
 * Returns `null` (instead of throwing) when MONGODB_URI is missing or the
 * database is unreachable, so callers can degrade gracefully.
 */
interface MongooseCache {
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as typeof globalThis & { mongooseCache?: MongooseCache };
const cache: MongooseCache = (globalForMongoose.mongooseCache ??= { promise: null });

export async function connectToDatabase(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  cache.promise ??= mongoose.connect(uri, {
    bufferCommands: false,
    serverSelectionTimeoutMS: 5000,
  });

  try {
    return await cache.promise;
  } catch (error) {
    // Allow the next request to retry instead of reusing a failed promise.
    cache.promise = null;
    console.error("MongoDB connection failed.", error instanceof Error ? error.message : error);
    return null;
  }
}

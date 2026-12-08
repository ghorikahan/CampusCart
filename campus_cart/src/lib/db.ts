import dns from "node:dns";
import mongoose, { type Mongoose } from "mongoose";
import { env } from "@/lib/env";

const LOOPBACK_DNS = new Set(["127.0.0.1", "::1"]);

function ensureSrvDnsResolver(uri: string): boolean {
  if (!uri.startsWith("mongodb+srv://")) return false;
  const servers = dns.getServers();
  if (servers.length === 0 || servers.every((s) => LOOPBACK_DNS.has(s))) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    return true;
  }
  return false;
}

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Connect to MongoDB using a global cached connection singleton.
 * Prevents multiple connections during hot-reloads in development
 * and handles serverless function lifecycles safely.
 */
export async function connectDB(customUri?: string): Promise<Mongoose> {
  const uri =
    customUri ||
    (process.env.USE_TEST_DB === "true" || process.env.NODE_ENV === "test"
      ? (process.env.MONGODB_URI_TEST || env.MONGODB_URI_TEST || env.MONGODB_URI)
      : env.MONGODB_URI);

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is missing.");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
      maxPoolSize: 10,
    };

    ensureSrvDnsResolver(uri);

    cached.promise = mongoose.connect(uri, opts).catch((err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      if (uri.startsWith("mongodb+srv://") && msg.includes("querySrv")) {
        // Fallback when local Windows/router DNS refuses SRV lookups
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        return mongoose.connect(uri, opts);
      }
      throw err;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;

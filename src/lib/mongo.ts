import { MongoClient, type Db } from "mongodb";

/**
 * Local-first MongoDB connection.
 * - Defaults to the local MongoDB service (mongodb://127.0.0.1:27017).
 * - Override with MONGODB_URI / MONGODB_DB when deploying elsewhere.
 * - Short timeouts so the site falls back gracefully when Mongo is down.
 */
const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
const dbName = process.env.MONGODB_DB ?? "prolodges";

const options = {
  serverSelectionTimeoutMS: 2500,
  connectTimeoutMS: 2500,
};

// Cache the client across hot reloads / route invocations
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    globalForMongo._mongoClientPromise = client.connect().catch((err) => {
      // allow a retry on next call instead of caching the rejection
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(dbName);
}

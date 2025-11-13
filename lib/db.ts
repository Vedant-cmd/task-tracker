import { MongoClient, type Db } from "mongodb";

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase() {
    if (cachedClient && cachedDb) {
        return { client: cachedClient, db: cachedDb };
    }

    const uri =
        process.env.NEXT_PUBLIC_DB_URI || "mongodb://localhost:27017/task-tracker";

    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db();

        cachedClient = client;
        cachedDb = db;

        return { client, db };
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
        throw error;
    }
}

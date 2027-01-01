import { MongoClient } from "mongodb";

let client;
let databasePromise;

export async function getInquiriesCollection() {
  const uri = process.env.MONGODB_URI;
  const databaseName = process.env.MONGODB_DB || "crest";
  if (!uri) throw new Error("MongoDB is not configured.");

  if (!databasePromise) {
    client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    databasePromise = client.connect()
      .then(() => client.db(databaseName))
      .catch(async (error) => {
        await client.close().catch(() => {});
        client = undefined;
        databasePromise = undefined;
        throw error;
      });
  }

  return (await databasePromise).collection("inquiries");
}

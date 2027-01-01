import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || "crest";

if (!uri) {
  console.error("Set MONGODB_URI in the project .env file before running database setup.");
  process.exitCode = 1;
} else {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const database = client.db(databaseName);
    try {
      await database.createCollection("inquiries");
      console.log(`Created ${databaseName}.inquiries`);
    } catch (error) {
      if (error.codeName === "NamespaceExists") {
        console.log(`${databaseName}.inquiries already exists`);
      } else {
        throw error;
      }
    }
  } catch (error) {
    console.error(`MongoDB setup failed (${error.name}). Check the URI, database permissions, and Atlas Network Access.`);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}
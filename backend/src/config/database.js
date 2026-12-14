import mongoose from "mongoose";

export async function connectDatabase(mongoUri) {
  if (!mongoUri) {
    throw new Error("MONGO_URI environment variable is missing");
  }

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");
}

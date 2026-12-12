import mongoose from "mongoose";
import { env } from "./env.js";

const connectDB = async () => {
  const connectionInstance = await mongoose.connect(env.mongodbUri);
  console.log(`Connected to MongoDB ${connectionInstance.connection.host}`);
};

const disconnectDB = async () => {
  await mongoose.disconnect();
};

export { connectDB, disconnectDB };

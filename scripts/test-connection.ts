// Test MongoDB connection
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import mongoose from "mongoose";

console.log("🔍 Testing MongoDB connection...");
console.log("URI:", process.env.MONGODB_URI?.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@'));

mongoose
  .connect(process.env.MONGODB_URI!)
  .then(() => {
    console.log("✅ SUCCESS! Connected to MongoDB Atlas");
    console.log("📊 Database:", mongoose.connection.db.databaseName);
    mongoose.disconnect();
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ FAILED! Connection error:");
    console.error(err.message);
    console.log("\n🔧 Troubleshooting steps:");
    console.log("1. Go to MongoDB Atlas → Database Access");
    console.log("2. Verify user 'admin' exists");
    console.log("3. Click 'Edit' on the user and set password to 'admin123'");
    console.log("4. Make sure user has 'Read and write to any database' privilege");
    console.log("5. Wait 1 minute after changes");
    console.log("6. Run 'npm run seed' again");
    process.exit(1);
  });

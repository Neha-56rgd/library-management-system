const mongoose = require("mongoose");

async function DbConnection() {
  try {
    const DB_URL = process.env.MONGO_URL;

    if (!DB_URL) {
      throw new Error("❌ MONGO_URL is not defined in .env file");
    }

    await mongoose.connect(DB_URL);

    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1); // stop app if DB connection fails
  }
}

module.exports = DbConnection;

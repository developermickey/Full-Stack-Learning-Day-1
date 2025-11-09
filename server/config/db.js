const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Use connection options to avoid deprecation warnings (optional for modern Mongoose)
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit process if DB fails to connect
  }
};

module.exports = connectDB;

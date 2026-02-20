const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    // Use embedded MongoDB if configured or if connection fails
    if (!mongoUri || mongoUri.includes('localhost')) {
      console.log("Starting Embedded MongoDB...");
      const mongod = await MongoMemoryServer.create();
      mongoUri = mongod.getUri();
      console.log(`Embedded MongoDB started at ${mongoUri}`);
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Attempt local connection first with a short timeout
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 2000 });
    console.log(`MongoDB Connected (Local): ${mongoose.connection.host}`);
  } catch (localError) {
    console.log(`Local MongoDB not running. Using In-Memory MongoDB instead...`);
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const inMemoryUri = mongoServer.getUri();
      await mongoose.connect(inMemoryUri);
      console.log(`MongoDB Connected (In-Memory): ${mongoose.connection.host}`);
    } catch (inMemoryError) {
      console.error(`Error: ${inMemoryError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;

//config/db.js
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    const connectionString =
      process.env.MONGODB_CONNECTION_STRING;
    await mongoose.connect(connectionString, {});
    console.log("MongoDB connected...");
    const collections =
      await mongoose.connection.db
        .listCollections()
        .toArray();
    console.log("Collections:", collections); //
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const connectDB = async () => {
  try {
    const connectionString = process.env.MONGODB_CONNECTION_STRING;
    await mongoose.connect(connectionString, {});
    console.log('MongoDB connected...');

    const products = await Product.find({});
    console.log('Test fetched products:', products);

    mongoose.disconnect();
  } catch (err) {
    console.error(err.message);
  }
};

connectDB();

// kết nối MongoDB bằng Mongoose
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gradebook';
const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Kết nối MongoDB thành công');
  } catch (err) {
    console.error('Lỗi kết nối MongoDB:', err);
    process.exit(1);
  }
};

module.exports = connectDB;
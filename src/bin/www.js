const http = require('http');
const app = require('../app');
const connectDB = require('../config/db');
require('dotenv').config();

// Kết nối MongoDB
connectDB();

const PORT = process.env.PORT || 3000;

// Tạo server
const server = http.createServer(app);

// Listen
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
const express = require('express');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const session = require('express-session');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: true
}));
app.use(morgan('dev'));

// Static files
app.use(express.static('src/public'));

// View engine
app.set('view engine', 'ejs');
app.set('views', './src/views');

// Routes
const authRoutes = require('./routes/authRoutes');
const gradeRoutes = require('./routes/gradeRoutes');

app.use('/', authRoutes);
app.use('/grades', gradeRoutes);

module.exports = app;
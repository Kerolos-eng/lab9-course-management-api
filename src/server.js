require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/course.routes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

global.mongoReady = false;
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use((req, res, next) => {
  res.setHeader('X-Lab', 'CSE343 Lab 9');
  next();
});
app.use('/api/courses', courseRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', database: global.mongoReady ? 'MongoDB' : 'Demo memory store' }));
app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(error.name === 'ValidationError' ? 400 : 500).json({ error: error.message });
});

async function start() {
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      global.mongoReady = true;
      console.log('Connected to MongoDB');
    } catch (error) {
      console.warn(`MongoDB connection failed: ${error.message}`);
      console.warn('Starting with the demo memory store so the API can still be tested.');
    }
  } else {
    console.warn('MONGODB_URI is not configured; using the demo memory store.');
  }
  app.listen(PORT, () => console.log(`Course API running at http://localhost:${PORT}`));
}

start();
module.exports = app;

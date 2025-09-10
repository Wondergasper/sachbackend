const mongoose = require('mongoose');
const config = require('./config');

const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('DB connection error:', error.message);
    // Don't exit the process, just log the error
    console.log('Continuing without database connection...');
  }

  mongoose.connection.on('connected', () => console.log('Mongoose event: connected'));
  mongoose.connection.on('error', (err) => console.error('Mongoose event: error', err));
  mongoose.connection.on('disconnected', () => console.warn('Mongoose event: disconnected'));
};

const dbStatus = () => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting', 'unauthorized', 'unknown'];
  return states[mongoose.connection.readyState] || 'unknown';
};

module.exports = connectDB;
module.exports.dbStatus = dbStatus; 
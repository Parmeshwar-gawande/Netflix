const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not set in .env');
}

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: 'location_grabber'
    });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
  }
};

const locationSchema = new mongoose.Schema(
  {
    lat: String,
    lon: String,
    accuracy: String,
    email: String,
    userAgent: String,
    ip: String
  },
  { timestamps: true }
);

const Location = mongoose.model('Location', locationSchema);

module.exports = {
  connectDB,
  Location
};

const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB, Location } = require('./db');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// API endpoint to receive location
app.post('/api/location', async (req, res) => {
  try {
    const { lat, lon, accuracy, email } = req.body;

    if (!lat || !lon) {
      return res
        .status(400)
        .json({ error: 'Latitude and longitude are required' });
    }

    const ip =
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'unknown';

    const userAgent = req.headers['user-agent'] || 'unknown';

    const doc = await Location.create({
      lat,
      lon,
      accuracy: accuracy || 'unknown',
      email: email || 'anonymous',
      userAgent,
      ip
    });

    console.log('📍 New location stored:', {
      id: doc._id.toString(),
      lat: doc.lat,
      lon: doc.lon,
      accuracy: doc.accuracy,
      ip: doc.ip
    });

    return res.json({
      success: true,
      message: 'Location stored successfully',
      id: doc._id
    });
  } catch (err) {
    console.error('❌ Error in /api/location:', err);
    return res
      .status(500)
      .json({ error: 'Internal server error while storing location' });
  }
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

module.exports = app;

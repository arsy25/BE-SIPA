const express = require('express');
const app = express();
const cors = require('cors');

const userRoutes = require('./routes/user.routes');
const deviceTypeRoutes = require('./routes/deviceType.routes');
const deviceRoutes = require('./routes/device.routes');
const deviceRealtimeDataRoutes = require('./routes/deviceRealtimeData.routes');
const deviceLogRoutes = require('./routes/deviceLog.routes');
const deviceUserRoutes = require('./routes/deviceUser.routes');
const openaiRoutes = require('./routes/openai.routes');

// Middleware untuk parsing JSON dan form URL-encoded
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Gunakan base path /iotapp untuk route-route API
app.use('/iotapp/users', userRoutes);
app.use('/iotapp/device-types', deviceTypeRoutes);
app.use('/iotapp/devices', deviceRoutes);
app.use('/iotapp/device-realtime-data', deviceRealtimeDataRoutes);
app.use('/iotapp/device-logs', deviceLogRoutes);
app.use('/iotapp/device-user', deviceUserRoutes);
app.use('/iotapp/openai', openaiRoutes);

// Middleware penanganan 404 untuk rute yang tidak ditemukan
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// Middleware penanganan error umum (letakkan paling akhir)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error' });
});

module.exports = app;

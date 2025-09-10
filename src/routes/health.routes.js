const express = require('express');
const os = require('os');
const { dbStatus } = require('../config/db');

const router = express.Router();

router.get('/health', (req, res) => {
  return res.status(200).json({
    success: true,
    data: {
      status: 'ok',
      uptimeSec: Math.round(process.uptime()),
      db: dbStatus(),
      memoryMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
      hostname: os.hostname(),
      timestamp: new Date().toISOString(),
    },
  });
});

module.exports = router;

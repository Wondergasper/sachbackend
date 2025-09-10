const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const config = require('./config/config');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const healthRoutes = require('./routes/health.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Check if we're in mock mode
const isMockMode = process.env.MOCK_MODE === 'true' || !process.env.MONGO_URI;

// Connect to database only if not in mock mode
if (!isMockMode) {
  connectDB();
} else {
  console.log('Running in MOCK MODE - No database connection required');
}

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Error handling
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
  if (isMockMode) {
    console.log('✅ Mock mode enabled - using in-memory storage');
  }
}); 
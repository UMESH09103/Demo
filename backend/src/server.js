const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const todoRoutes = require('./routes/todoRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

const path = require('path');
const fs = require('fs');

// Favicon handler
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API Routes
app.use('/api/todos', todoRoutes);

// Serve Frontend Static Build if available
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
const localDistPath = path.join(__dirname, '../public');

let staticPath = null;
if (fs.existsSync(frontendDistPath)) {
  staticPath = frontendDistPath;
} else if (fs.existsSync(localDistPath)) {
  staticPath = localDistPath;
}

if (staticPath) {
  console.log(`📦 Serving static frontend from: ${staticPath}`);
  app.use(express.static(staticPath));

  // SPA fallback for all frontend routes
  app.get('*', (req, res, next) => {
    if (req.originalUrl.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(staticPath, 'index.html'));
  });
} else {
  // Fallback API info if frontend is not built
  app.get('/', (req, res) => {
    res.json({
      message: '🚀 React Native Todo App Backend API is running',
      version: '1.0.0',
      status: 'online',
      endpoints: {
        todos: '/api/todos',
        stats: '/api/todos/stats/overview',
        health: '/api/health',
      },
    });
  });
}

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}/api/todos`);
  console.log(`🩺 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`==================================================\n`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`);
});

module.exports = app;

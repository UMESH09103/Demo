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

// Favicon handler
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Root & Health check routes
app.get('/', (req, res) => {
  if (req.accepts('html')) {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>TaskFlow Backend API</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0B0F19; color: #F8FAFC; padding: 40px 20px; text-align: center; }
          .card { max-width: 600px; margin: 0 auto; background: #151D2F; border: 1px solid #24324D; border-radius: 16px; padding: 32px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
          h1 { color: #6366F1; margin-bottom: 8px; font-size: 26px; }
          .badge { display: inline-block; background: rgba(16, 185, 129, 0.15); color: #10B981; border: 1px solid rgba(16, 185, 129, 0.3); padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; margin-bottom: 20px; }
          .endpoints { text-align: left; background: #1E293B; border-radius: 10px; padding: 16px; margin-top: 20px; font-family: monospace; font-size: 14px; }
          .endpoint { margin: 8px 0; }
          .endpoint a { color: #06B6D4; text-decoration: none; font-weight: bold; }
          .endpoint a:hover { text-decoration: underline; }
          .method { display: inline-block; width: 50px; color: #10B981; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🚀 TaskFlow Backend API</h1>
          <div class="badge">● Status: Live & Connected to MongoDB Atlas</div>
          <p style="color: #94A3B8; font-size: 15px; margin: 0;">Your Express REST API is running successfully in production on Render.</p>
          <div class="endpoints">
            <div style="color: #94A3B8; margin-bottom: 8px; font-size: 12px; text-transform: uppercase;">Available Endpoints:</div>
            <div class="endpoint"><span class="method">GET</span> <a href="/api/todos" target="_blank">/api/todos</a></div>
            <div class="endpoint"><span class="method">GET</span> <a href="/api/todos/stats/overview" target="_blank">/api/todos/stats/overview</a></div>
            <div class="endpoint"><span class="method">GET</span> <a href="/api/health" target="_blank">/api/health</a></div>
          </div>
        </div>
      </body>
      </html>
    `);
  }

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

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API Routes
app.use('/api/todos', todoRoutes);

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

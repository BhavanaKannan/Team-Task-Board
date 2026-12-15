/**
 * Express Server
 * 
 * This is the main server file that:
 * - Loads environment variables
 * - Initializes Express application
 * - Defines middleware
 * - Mounts routes
 * - Starts the server
 */

require('dotenv').config();
const express = require('express');
const path = require('path');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

// Middleware
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// API Routes
app.use('/api/tasks', taskRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Serve the main HTML page for all other routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.url}`
  });
});

// Error handling middleware
// Honors client-error statuses set by middleware (e.g. 400 for malformed JSON,
// 413 for oversized bodies) instead of reporting every failure as a 500.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const isClientError = status >= 400 && status < 500;

  if (!isClientError) {
    console.error('Server error:', err);
  }

  res.status(status).json({
    success: false,
    error: isClientError ? 'Bad Request' : 'Internal Server Error',
    message: err.type === 'entity.parse.failed'
      ? 'Request body is not valid JSON'
      : (isClientError || process.env.NODE_ENV !== 'production')
        ? err.message
        : 'An unexpected error occurred'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Server is running on http://localhost:${PORT}`);
  console.log(`📝 API endpoint: http://localhost:${PORT}/api/tasks\n`);
});

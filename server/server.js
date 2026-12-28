
const express = require('express');
const cors = require('cors');

const bookRoutes = require('./bookRoutes');
const loanRoutes = require('./loanRoutes');
const statsRoutes = require('./statsRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to SmartLibrary API!',
    status: 'Server is running',
  });
});

// API routes
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/stats', statsRoutes);

// Not found route
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    message: 'Internal server error',
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('================================');
  console.log(' SmartLibrary Server Started');
  console.log(` http://localhost:${PORT}`);
  console.log(` http://localhost:${PORT}/api/books`);
  console.log(` http://localhost:${PORT}/api/loans`);
  console.log(` http://localhost:${PORT}/api/stats`);
  console.log('================================');
});

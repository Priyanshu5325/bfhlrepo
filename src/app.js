const express = require('express');
const cors = require('cors');
require('dotenv').config();

const bfhlRoutes = require('./routes/bfhl');
const healthRoutes = require('./routes/health');
const { notFoundHandler, globalErrorHandler } = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/bfhl', bfhlRoutes);
app.use('/health', healthRoutes);

// Error handlers
app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;

/**
 * PropertyHub - AI-Powered Real Estate Management Platform
 * 
 * Developer: Horla Defi
 * Copyright © 2024 Horla Defi. All Rights Reserved.
 * Version: 3.0 - Production Ready
 * Last Updated: December 9, 2024
 * 
 * Backend Server - Main Entry Point
 * This is proprietary software. Unauthorized copying or distribution is prohibited.
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Use Mock Database (In-Memory) for Testing
const mockDb = require('./db/mockDb');
mockDb.connect().then(() => {
  console.log('✅ Database Ready (Mock In-Memory)');
}).catch(err => console.log('Database connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/properties', require('./routes/properties'));
app.use('/api/tenants', require('./routes/tenants'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/agents', require('./routes/agents'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ============================
// MIDDLEWARE
// ============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the parent directory (your index.html)
app.use(express.static(path.join(__dirname, '..')));

// ============================
// ROUTES
// ============================

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Contact form submission
app.post('/api/contact', require('./routes/contact'));

// Serve portfolio (index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Route not found',
        path: req.path
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// ============================
// START SERVER
// ============================
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════╗
║   PORTFOLIO SERVER STARTED SUCCESSFULLY   ║
╚══════════════════════════════════════════╝

🚀 Server running at: http://localhost:${PORT}
📧 Contact API: http://localhost:${PORT}/api/contact
✓ Press Ctrl+C to stop the server
    `);
});

module.exports = app;

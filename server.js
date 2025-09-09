const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com", "https://fonts.googleapis.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
            imgSrc: ["'self'", "data:", "https://images.unsplash.com"],
            connectSrc: ["'self'", "https://api.telegram.org"]
        }
    }
}));

app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname)));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint to get bot configuration
app.get('/api/bot-config', (req, res) => {
    res.json({ 
        botToken: process.env.TELEGRAM_BOT_URI || '7630474432:AAEdSMA4Vtzqi-XV6QJpL7c9kvuA9-ffuZU',
        timestamp: new Date().toISOString()
    });
});

// API endpoint for health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Kitob Buyurtma Server is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// API endpoint for form submission (optional backup)
app.post('/api/order', (req, res) => {
    console.log('📚 New Book Order Received:', req.body);
    res.json({ 
        success: true, 
        message: 'Buyurtma qabul qilindi!',
        timestamp: new Date().toISOString()
    });
});

// Handle 404
app.use('*', (req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

// Error handling
app.use((error, req, res, next) => {
    console.error('Server Error:', error);
    res.status(500).json({ 
        error: 'Server xatosi yuz berdi',
        message: error.message 
    });
});

// Start server
app.listen(PORT, () => {
    console.log('🚀 ========================================');
    console.log('📚 KITOB BUYURTMA SERVER ISHGA TUSHDI!');
    console.log('🚀 ========================================');
    console.log(`🌐 Server: http://localhost:${PORT}`);
    console.log(`📱 Local: http://127.0.0.1:${PORT}`);
    console.log(`⏰ Vaqt: ${new Date().toLocaleString('uz-UZ')}`);
    console.log('🚀 ========================================');
    console.log('');
    console.log('💡 Quyidagi buyruqlardan foydalaning:');
    console.log('   npm run dev  - Development rejimda ishga tushirish');
    console.log('   npm start    - Production rejimda ishga tushirish');
    console.log('   Ctrl+C       - Serverni to\'xtatish');
    console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 Server to\'xtatilmoqda...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n🛑 Server to\'xtatildi.');
    process.exit(0);
});
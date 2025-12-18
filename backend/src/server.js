import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';

// Load environment variables
dotenv.config();
// Using port 5002

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RechargeX Backend API',
    version: '1.0.0',
    endpoints: {
      sendOtp: 'POST /api/auth/send-otp',
      verifyOtp: 'POST /api/auth/verify-otp',
      health: 'GET /health'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

// Start server
const PORT = process.env.PORT || 5002;

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();
    
    // Then start listening
    const server = app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════╗
║   🚀 RechargeX Backend Server Running     ║
║   📡 Port: ${PORT}                           ║
║   🔐 Twilio Verify: Enabled                ║
║   💾 MongoDB: Connected                    ║
╚════════════════════════════════════════════╝
      `);
      console.log(`\n✅ Server is listening on http://localhost:${PORT}`);
      console.log(`📌 Press Ctrl+C to stop\n`);
    });

    server.on('error', (error) => {
      console.error('❌ Server error:', error);
      process.exit(1);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('\n👋 SIGTERM signal received: closing HTTP server');
      server.close(() => {
        console.log('🔒 HTTP server closed');
        mongoose.connection.close();
        process.exit(0);
      });
    });

    process.on('SIGINT', () => {
      console.log('\n👋 SIGINT signal received: closing HTTP server');
      server.close(() => {
        console.log('🔒 HTTP server closed');
        mongoose.connection.close();
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

startServer();

export default app;
 

import express, { Application, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import routes from './routes';

// Load environment variables
dotenv.config();

// Create Express app
const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
const API_PREFIX = process.env.API_PREFIX || '/api/v1';
app.use(API_PREFIX, routes);

// Health check route
app.get('/health', (_, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Menu Management API is running',
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get('/', (_, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Menu Management API',
    version: '1.0.0',
    endpoints: {
      categories: `${API_PREFIX}/categories`,
      subCategories: `${API_PREFIX}/subcategories`,
      items: `${API_PREFIX}/items`,
      search: `${API_PREFIX}/items/search?name=query`
    }
  });
});

// 404 handler
app.use((_, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler
app.use((err: any, res: Response) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();
    
    // Start Express server
    app.listen(PORT, () => {
      console.log(`\n🚀 Server is running on port ${PORT}`);
      console.log(`📡 API Base URL: http://localhost:${PORT}${API_PREFIX}`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
      console.log(`\n✨ Ready to accept requests!\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
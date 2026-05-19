import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import hpp from 'hpp';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { initializeCronJobs } from './server/jobs/cron.js';
import apiRoutes from './server/routes/index.js';
import { notFound, errorHandler } from './server/middlewares/error.middleware.js';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Let express know it is behind a proxy
  app.set('trust proxy', 1);
  
  // Initialize Background Jobs
  initializeCronJobs();

  // Security & Performance Middlewares
  app.use(compression()); // Compress responses
  app.use(cors());
  app.use(helmet({
    contentSecurityPolicy: false, // Disabled for Vite development/iFrame preview compatibility
    crossOriginEmbedderPolicy: false
  }));
  app.use(express.json({ limit: '10kb' })); // Limit body size against payload attacks
  app.use(hpp()); // Prevent HTTP Parameter Pollution

  // Rate Limiting (100 requests per 15 minutes per IP for API)
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100,
    message: 'Too many requests from this IP, please try again later.',
  });
  app.use('/api', apiLimiter);

  // API Routes
  app.use('/api', apiRoutes);

  // Error Middleware for API routes
  app.use('/api', notFound);
  app.use('/api', errorHandler);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});

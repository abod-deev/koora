import express from 'express';
import authRoutes from './auth.routes.js';
import newsRoutes from './news.routes.js';
import matchesRoutes from './matches.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/news', newsRoutes);
router.use('/matches', matchesRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is working properly' });
});

export default router;

import express from 'express';
import { getNews, getNewsById, createNews } from '../controllers/news.controller.js';
import { protect, admin } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.route('/').get(getNews).post(protect, admin, createNews);
router.route('/:id').get(getNewsById);

export default router;

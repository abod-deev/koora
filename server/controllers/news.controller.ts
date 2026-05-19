import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { supabaseAdmin } from '../db/supabase.js';

// @desc    Fetch all news
// @route   GET /api/news
// @access  Public
export const getNews = asyncHandler(async (req: Request, res: Response) => {
  const pageSize = Number(req.query.pageSize) || 10;
  const page = Number(req.query.pageNumber) || 1;
  const keyword = req.query.keyword as string || '';

  let query = supabaseAdmin.from('news').select('*, author:users(name), category_info:categories(name)', { count: 'exact' });

  if (keyword) {
    query = query.ilike('title', `%${keyword}%`);
  }

  const { data: news, count, error } = await query
    .range((page - 1) * pageSize, page * pageSize - 1)
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500);
    throw new Error('فشل جلب الأخبار');
  }

  // Format to match old structure
  const formattedNews = news.map(n => ({
    _id: n.id,
    title: n.title,
    content: n.content,
    image: n.image,
    category: { name: n.category_info?.name || n.category },
    author: { name: n.author?.name || 'Unknown' },
    createdAt: n.created_at,
    views: n.views
  }));

  res.json({ news: formattedNews, page, pages: Math.ceil((count || 0) / pageSize), total: count || 0 });
});

// @desc    Fetch single news by id
// @route   GET /api/news/:id
// @access  Public
export const getNewsById = asyncHandler(async (req: Request, res: Response) => {
  const { data: newsItem, error } = await supabaseAdmin
    .from('news')
    .select('*, author:users(name), category_info:categories(name)')
    .eq('id', req.params.id)
    .single();

  if (newsItem && !error) {
    res.json({
        _id: newsItem.id,
        title: newsItem.title,
        content: newsItem.content,
        image: newsItem.image,
        category: { name: newsItem.category_info?.name || newsItem.category },
        author: { name: newsItem.author?.name || 'Unknown' },
        createdAt: newsItem.created_at,
        views: newsItem.views
    });
  } else {
    res.status(404);
    throw new Error('الخبر غير موجود');
  }
});

// @desc    Create a news article
// @route   POST /api/news
// @access  Private/Admin
export const createNews = asyncHandler(async (req: any, res: Response) => {
  const { title, content, image, category } = req.body;

  const { data: createdNews, error } = await supabaseAdmin.from('news').insert({
    title,
    content,
    image,
    category,
    author_id: req.user.id
  }).select().single();

  if (error) {
    res.status(400);
    throw new Error('فشل إنشاء الخبر');
  }

  res.status(201).json(createdNews);
});


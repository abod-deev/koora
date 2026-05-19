import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { supabaseAdmin } from '../db/supabase.js';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const authUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { data, error } = await supabaseAdmin.auth.signInWithPassword({
    email,
    password
  });

  if (error || !data.user) {
    res.status(401);
    throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
  }

  // Fetch role
  const { data: userProfile } = await supabaseAdmin.from('users').select('*').eq('id', data.user.id).single();

  res.json({
    _id: data.user.id,
    name: userProfile?.name || data.user.email,
    email: data.user.email,
    role: userProfile?.role || 'user',
    token: data.session.access_token,
  });
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const validation = registerSchema.safeParse(req.body);
  
  if (!validation.success) {
    res.status(400);
    throw new Error('بيانات غير صالحة');
  }

  const { name, email, password } = validation.data;

  // Supabase takes care of checking if user exists implicitly during sign up
  const { data, error } = await supabaseAdmin.auth.signUp({
    email,
    password
  });

  if (error || !data.user) {
    res.status(400);
    throw new Error(error?.message || 'المستخدم موجود بالفعل');
  }

  // Create user profile
  await supabaseAdmin.from('users').insert({
    id: data.user.id,
    name,
    email,
    role: 'user'
  });

  res.status(201).json({
    _id: data.user.id,
    name,
    email,
    role: 'user',
    token: data.session?.access_token || '', // Sometimes email confirmation is required
  });
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = asyncHandler(async (req: any, res: Response) => {
  const { data: user, error } = await supabaseAdmin.from('users').select('*').eq('id', req.user.id).single();

  if (user && !error) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(404);
    throw new Error('المستخدم غير موجود');
  }
});

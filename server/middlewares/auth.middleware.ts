import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin } from '../db/supabase.js';

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      
      const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
      
      if (error || !user) {
        return res.status(401).json({ message: 'غير مصرح لك، التوكن غير صالح' });
      }
      
      const { data: userProfile } = await supabaseAdmin.from('users').select('*').eq('id', user.id).single();
      
      req.user = {
        id: user.id,
        email: user.email,
        ...userProfile
      };
      
      return next();
    } catch (error) {
      return res.status(401).json({ message: 'غير مصرح لك، التوكن غير صالح' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'غير مصرح لك، لا يوجد توكن' });
  }
};

export const admin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'غير مصرح لك، حسابك ليس بصلاحيات مسؤول' });
  }
};

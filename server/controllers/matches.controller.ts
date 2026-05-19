import { Request, Response } from 'express';
import { supabaseAdmin } from '../db/supabase.js';

export const getMatches = async (req: Request, res: Response) => {
  try {
    const status = req.query.status as string; // 'live', 'finished', 'upcoming'
    const limit = parseInt(req.query.limit as string) || 20;

    let query = supabaseAdmin.from('matches').select('*');
    
    if (status) {
       query = query.eq('status', status);
    }

    if (status === 'finished') {
       query = query.order('match_date', { ascending: false });
    } else {
       query = query.order('match_date', { ascending: true });
    }

    const { data: matches, error } = await query.limit(limit);

    if (error) {
      throw error;
    }

    // Map to frontend expectation
    const formattedMatches = (matches || []).map((m: any) => ({
      id: m.external_id,
      team1: m.team_home,
      team1Logo: m.team_home_logo,
      score1: m.score_home,
      team2: m.team_away,
      team2Logo: m.team_away_logo,
      score2: m.score_away,
      time: m.match_time,
      status: m.status,
      league: m.league,
      date: m.match_date
    }));

    res.json(formattedMatches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ message: 'Internal server error while fetching matches' });
  }
};

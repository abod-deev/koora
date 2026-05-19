-- Supabase SQL Schema for Koora Plus
-- Run this in your Supabase SQL Editor

-- 1. Users table
CREATE TABLE users (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- 2. Categories table
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- 3. News table
CREATE TABLE news (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image TEXT,
  category_id UUID REFERENCES categories(id) NULL,
  category TEXT NOT NULL,
  author_id UUID REFERENCES users(id) NULL,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE news ENABLE ROW LEVEL SECURITY;

-- 4. Matches table
CREATE TABLE matches (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  external_id TEXT UNIQUE NOT NULL,
  team_home TEXT NOT NULL,
  team_home_logo TEXT,
  team_away TEXT NOT NULL,
  team_away_logo TEXT,
  score_home INTEGER,
  score_away INTEGER,
  match_date TIMESTAMP WITH TIME ZONE NOT NULL,
  league TEXT NOT NULL,
  status TEXT NOT NULL,
  match_time TEXT NOT NULL,
  source TEXT DEFAULT 'api',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE matches ENABLE ROW LEVEL SECURITY;

-- 5. Comments table
CREATE TABLE comments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  news_id UUID REFERENCES news(id),
  match_id UUID REFERENCES matches(id),
  parent_id UUID REFERENCES comments(id) NULL,
  content TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  is_reported BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Security Policies (RLS)

-- Admins can do anything
CREATE POLICY "Admins can manage all users" ON users FOR ALL USING (auth.uid() IN (SELECT id FROM users WHERE role = 'admin'));
CREATE POLICY "Admins can manage news" ON news FOR ALL USING (auth.uid() IN (SELECT id FROM users WHERE role = 'admin'));
CREATE POLICY "Admins can manage matches" ON matches FOR ALL USING (auth.uid() IN (SELECT id FROM users WHERE role = 'admin'));
CREATE POLICY "Admins can manage categories" ON categories FOR ALL USING (auth.uid() IN (SELECT id FROM users WHERE role = 'admin'));

-- Public Read Policies
CREATE POLICY "Public profiles are viewable by everyone." ON users FOR SELECT USING (true);
CREATE POLICY "News are viewable by everyone." ON news FOR SELECT USING (true);
CREATE POLICY "Matches are viewable by everyone." ON matches FOR SELECT USING (true);
CREATE POLICY "Categories are viewable by everyone." ON categories FOR SELECT USING (true);
CREATE POLICY "Comments are viewable by everyone." ON comments FOR SELECT USING (true);

-- Authenticated Users Policies
CREATE POLICY "Users can insert their own profile." ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Authenticated users can create comments" ON comments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own comments" ON comments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own comments" ON comments FOR DELETE USING (auth.uid() = user_id);

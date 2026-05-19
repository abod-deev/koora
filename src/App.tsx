/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';

import { Layout } from './components/layout/Layout';

// Lazy loading pages for better performance (Code Splitting)
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const News = lazy(() => import('./pages/News').then(module => ({ default: module.News })));
const NewsDetail = lazy(() => import('./pages/NewsDetail').then(module => ({ default: module.NewsDetail })));
const Matches = lazy(() => import('./pages/Matches').then(module => ({ default: module.Matches })));
const Teams = lazy(() => import('./pages/Teams').then(module => ({ default: module.Teams })));
const TeamDetail = lazy(() => import('./pages/TeamDetail').then(module => ({ default: module.TeamDetail })));
const Players = lazy(() => import('./pages/Players').then(module => ({ default: module.Players })));
const PlayerDetail = lazy(() => import('./pages/PlayerDetail').then(module => ({ default: module.PlayerDetail })));
const Admin = lazy(() => import('./pages/Admin').then(module => ({ default: module.Admin })));
const Login = lazy(() => import('./pages/Login').then(module => ({ default: module.Login })));

function PageLoader() {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center text-primary">
      <Loader2 className="h-8 w-8 animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="news" element={<News />} />
              <Route path="news/:id" element={<NewsDetail />} />
              <Route path="matches" element={<Matches />} />
              <Route path="teams" element={<Teams />} />
              <Route path="teams/:id" element={<TeamDetail />} />
              <Route path="players" element={<Players />} />
              <Route path="players/:id" element={<PlayerDetail />} />
              <Route path="admin" element={<Admin />} />
            </Route>
            <Route path="/login" element={<Login />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface NewsCardProps {
  key?: React.Key;
  news: {
    id: number | string;
    title: string;
    brief: string;
    image: string;
    category: string;
    time: string;
    author?: string;
    views?: number;
  };
  index?: number;
}

export function NewsCard({ news, index = 0 }: NewsCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <Link to={`/news/${news.id}`} className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 block">
        <img
          src={news.image}
          alt={news.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 end-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-md">
          {news.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between px-1 pb-1">
        <div>
          <h3 className="mb-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-slate-100 line-clamp-2">
            <Link to={`/news/${news.id}`}>{news.title}</Link>
          </h3>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
            {news.brief}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-400 border-t border-slate-50 dark:border-slate-800/50 pt-3">
          <div className="flex items-center gap-3">
            {news.author && (
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {news.author}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {news.time}
            </span>
          </div>
          {news.views && (
             <span className="flex items-center gap-1">
               <Eye className="h-3.5 w-3.5" />
               {news.views}
             </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

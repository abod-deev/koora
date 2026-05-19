import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { breakingNews } from '@/lib/mock-data';
import { Zap } from 'lucide-react';

export function BreakingNews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % breakingNews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-3 overflow-hidden rounded-xl bg-white p-2 shadow-sm dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-red-500 px-3 py-1.5 text-sm font-bold text-white shadow-sm shadow-red-500/20">
        <Zap className="h-4 w-4" fill="currentColor" /> عاجل
      </div>
      <div className="relative flex-1 h-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 flex items-center text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            <span className="truncate">{breakingNews[index]}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

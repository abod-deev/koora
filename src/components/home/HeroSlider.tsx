import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNews } from '@/hooks/use-news';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const { news, isLoading } = useNews();
  
  const sliderNews = (news || []).filter((n: any) => n.isFeatured).length > 0
    ? (news || []).filter((n: any) => n.isFeatured)
    : (news || []).slice(0, 3); // Fallback to latest 3 if no featured

  useEffect(() => {
    if (sliderNews.length === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % sliderNews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [sliderNews.length]);

  if (isLoading || sliderNews.length === 0) {
    return <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1] w-full overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"></div>;
  }

  const currentItem = sliderNews[index];
  const uniqueId = currentItem.id || currentItem._id;

  return (
    <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1] w-full overflow-hidden rounded-2xl group shadow-sm">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src={currentItem.image} 
            alt={currentItem.title}
            fetchPriority="high" 
            className="h-full w-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-900/10 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
          
          <div className="absolute bottom-0 start-0 w-full p-6 md:p-8 lg:p-10 pointer-events-none">
            <span className="mb-4 inline-block rounded bg-primary px-3 py-1.5 text-xs font-bold text-white shadow-sm pointer-events-auto">
              {currentItem.category?.name || currentItem.category || 'أخبار'}
            </span>
            <Link to={`/news/${uniqueId}`} className="pointer-events-auto block">
              <h2 className="mb-4 text-2xl font-black leading-tight text-white drop-shadow-md sm:text-3xl md:text-4xl lg:text-5xl lg:leading-[1.15] hover:text-primary-100 transition-colors">
                {currentItem.title}
              </h2>
            </Link>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Clock className="h-4 w-4" />
              <span>{currentItem.date || currentItem.time || new Date(currentItem.createdAt).toLocaleDateString('ar-EG')}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Slider Controls / Dots */}
      <div className="absolute bottom-6 end-6 md:bottom-8 md:end-8 flex items-center justify-center gap-2">
        {sliderNews.map((_: any, idx: number) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              idx === index ? 'w-8 bg-primary' : 'w-2 bg-white/50 hover:bg-white'
            }`}
            aria-label={`الذهاب للشريحة ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

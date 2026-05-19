import { useNews } from '@/hooks/use-news';
import { Clock, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function LatestNews() {
  const { news, isLoading, isUsingMock } = useNews({ pageSize: 4 });
  // Taking only first 4
  const displayNews = (news || []).slice(0, 4);

  return (
    <section>
      <div className="mb-6 flex items-end justify-between border-b border-slate-200 pb-2 dark:border-slate-800">
        <h2 className="text-2xl font-black relative flex items-center gap-3 before:absolute before:-bottom-[11px] before:start-0 before:h-1 before:w-1/2 before:bg-primary before:content-['']">
          آخر الأخبار
          {isUsingMock && (
             <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2 py-0.5 rounded-md dark:bg-amber-900/30 dark:text-amber-400">تجريبي</span>
          )}
        </h2>
        <Link to="/news" className="text-sm font-bold text-slate-500 hover:text-primary transition-colors dark:text-slate-400">
          عرض الكل {/* &larr; if you want arrow */}
        </Link>
      </div>
      
      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {displayNews.map((item: any, idx: number) => (
            <motion.article 
              key={item.id || item._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="group flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <Link to={`/news/${item.id || item._id}`} className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 block">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                />
                <span className="absolute top-3 end-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-md">
                  {item.category?.name || item.category || 'أخبار'}
                </span>
              </Link>
              
              <div className="flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <h3 className="mb-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-slate-100 line-clamp-2">
                    <Link to={`/news/${item.id || item._id}`}>{item.title}</Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                    {item.brief}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Clock className="h-4 w-4" />
                  <span>{item.date || item.time || new Date(item.createdAt).toLocaleDateString('ar-EG')}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}

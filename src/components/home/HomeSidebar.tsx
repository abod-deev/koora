import { trendingNews } from '@/lib/mock-data';
import { Flame } from 'lucide-react';
import { StandingsTable } from '@/components/matches/StandingsTable';

export function HomeSidebar() {
  return (
    <aside className="flex flex-col gap-6 md:gap-8">
      {/* Standings Widget */}
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        <div className="border-b border-slate-100 p-5 pb-4 dark:border-slate-800">
          <h3 className="text-lg font-black relative inline-block before:absolute before:-bottom-[17px] before:start-0 before:h-1 before:w-1/2 before:bg-primary before:content-['']">
            ترتيب الدوري الإنجليزي
          </h3>
        </div>
        
        <StandingsTable league="الدوري الإنجليزي" />
        
        <div className="p-3 bg-slate-50 border-t border-slate-100 dark:bg-slate-900 dark:border-slate-800 text-center">
          <button className="text-sm font-bold text-slate-600 transition-colors hover:text-primary dark:text-slate-400">
            عرض الجدول كاملاً
          </button>
        </div>
      </div>

      {/* Trending Widget */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <h3 className="text-lg font-black flex items-center gap-2 relative inline-block before:absolute before:-bottom-[13px] before:start-0 before:h-1 before:w-1/2 before:bg-orange-500 before:content-['']">
            <Flame className="h-5 w-5 text-orange-500" fill="currentColor" />
            الأكثر قراءة
          </h3>
        </div>
        
        <div className="flex flex-col gap-4">
          {trendingNews.map((news, idx) => (
            <div key={idx} className="group flex items-start gap-4 cursor-pointer">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-lg font-black text-slate-400 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-slate-800 dark:text-slate-500">
                {idx + 1}
              </span>
              <h4 className="text-sm font-bold leading-relaxed text-slate-700 dark:text-slate-200 group-hover:text-orange-500 transition-colors line-clamp-2 mt-0.5">
                {news.title}
              </h4>
            </div>
          ))}
        </div>
      </div>

      {/* Ad Widget */}
      <div className="aspect-square w-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center p-5 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="text-slate-400 font-medium text-sm text-center">
          مساحة إعلانية<br/>
          <span className="text-xs">300 x 250</span>
        </div>
      </div>
    </aside>
  );
}

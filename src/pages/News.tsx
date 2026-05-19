import { useState, useMemo } from 'react';
import { useNews } from '@/hooks/use-news';
import { NewsCard } from '@/components/news/NewsCard';
import { Filter, Search, Loader2 } from 'lucide-react';

export function News() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [visibleCount, setVisibleCount] = useState(6);

  const { news, isLoading, isError, isUsingMock } = useNews();

  const categories = ['الكل', 'ريال مدريد', 'الدوري الإنجليزي', 'دوري الأبطال', 'كرة عربية', 'انتقالات', 'تقارير'];

  const filteredNews = useMemo(() => {
    return news?.filter((n: any) => {
      const matchesSearch = n.title.includes(searchTerm) || n.brief.includes(searchTerm);
      const matchesCategory = activeCategory === 'الكل' || n.category === activeCategory || n.category?.name === activeCategory;
      return matchesSearch && matchesCategory;
    }) || [];
  }, [news, searchTerm, activeCategory]);

  const visibleNews = filteredNews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNews.length;

  return (
    <div className="space-y-8 pb-10">
      {/* Header & Filters */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
            أحدث الأخبار
            {isUsingMock && (
              <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2 py-1 rounded-md dark:bg-amber-900/30 dark:text-amber-400">بيانات تجريبية</span>
            )}
          </h1>
          <p className="text-slate-500 dark:text-slate-400">تغطية شاملة لأهم أحداث كرة القدم العالمية والمحلية.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="ابحث في الأخبار..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-10 w-full sm:w-64 rounded-full border border-slate-200 bg-white px-4 pe-4 ps-10 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <div className="flex items-center gap-1.5 px-2 text-slate-400">
           <Filter className="h-4 w-4" />
        </div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setActiveCategory(cat); setVisibleCount(6); }}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              activeCategory === cat 
                ? 'bg-primary text-white shadow-sm' 
                : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Content */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-primary">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="mt-4 text-slate-500 font-medium tracking-wide">جاري تحميل الأخبار...</p>
        </div>
      ) : isError && !isUsingMock ? (
        <div className="flex flex-col items-center justify-center py-20 text-center text-red-500">
          <p className="text-lg font-bold">حدث خطأ أثناء تحميل الأخبار.</p>
        </div>
      ) : filteredNews.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleNews.map((newsItem: any, idx: number) => (
              <NewsCard key={newsItem.id || newsItem._id} news={{
                ...newsItem,
                id: newsItem.id || newsItem._id,
                category: newsItem.category?.name || newsItem.category
              }} index={idx} />
            ))}
          </div>
          
          {hasMore && (
            <div className="flex justify-center pt-8">
              <button 
                onClick={() => setVisibleCount(v => v + 6)}
                className="rounded-full bg-white px-8 py-3 text-sm font-bold text-slate-700 shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                تحميل المزيد من الأخبار
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
           <span className="text-4xl mb-4">🔍</span>
           <h3 className="text-xl font-bold mb-2">لم يتم العثور على نتائج</h3>
           <p className="text-slate-500">جرب البحث بكلمات مختلفة أو تغيير التصنيف.</p>
        </div>
      )}
    </div>
  );
}

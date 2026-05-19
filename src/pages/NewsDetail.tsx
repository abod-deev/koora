import { useParams, Link } from 'react-router-dom';
import { useNewsDetail } from '@/hooks/use-news';
import { ArrowRight, Clock, User, Eye, Share2, Facebook, Twitter, Link as LinkIcon, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { allNews } from '@/lib/mock-data'; // Only for related right now
import { CommentsSection } from '@/components/comments/CommentsSection';

export function NewsDetail() {
  const { id } = useParams();
  const { newsItem, isLoading, isError, isUsingMock } = useNewsDetail(id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (newsItem) {
      document.title = `${newsItem.title} | كورة بلس`;
    }
  }, [newsItem]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-primary">
         <Loader2 className="h-10 w-10 animate-spin mb-4" />
         <p className="text-lg font-medium text-slate-500">جاري تحميل الخبر...</p>
      </div>
    );
  }

  if (isError || !newsItem) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-center">
         <h1 className="text-3xl font-bold mb-4">الخبر غير موجود</h1>
         <Link to="/news" className="text-primary hover:underline">العودة للأخبار</Link>
      </div>
    );
  }

  // Related news - just take some random ones except current from mock for now
  const relatedNews = allNews.filter(n => n.id !== Number(id)).slice(0, 3);
  const categoryName = newsItem.category?.name || newsItem.category || 'غير مصنف';
  const authorName = newsItem.author?.name || newsItem.author;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 pb-10">
      <article className="lg:col-span-8">
        <Link to="/news" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary mb-6 transition-colors dark:text-slate-400">
          <ArrowRight className="h-4 w-4" />
          العودة للأخبار
        </Link>
        
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block rounded bg-primary/10 px-3 py-1 text-sm font-bold text-primary dark:bg-primary/20">
              {categoryName}
            </span>
            {isUsingMock && (
               <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2 py-1 rounded-md dark:bg-amber-900/30 dark:text-amber-400">بيانات تجريبية</span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4 text-slate-900 dark:text-white">
            {newsItem.title}
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            {newsItem.brief}
          </p>
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              {authorName && (
                <span className="flex items-center gap-1.5">
                  <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center dark:bg-slate-700">
                    <User className="h-4 w-4" />
                  </div>
                  {authorName}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-slate-500">
                <Clock className="h-4 w-4" />
                {newsItem.date || newsItem.time || new Date(newsItem.createdAt).toLocaleDateString('ar-EG')}
              </span>
              {newsItem.views !== undefined && (
                <span className="flex items-center gap-1.5 text-slate-500">
                  <Eye className="h-4 w-4" />
                  {newsItem.views} مشاهدة
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500 hidden sm:inline-block">مشاركة:</span>
              <button className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#1877F2] hover:text-white transition-colors dark:bg-slate-800 dark:text-slate-400">
                <Facebook className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#1DA1F2] hover:text-white transition-colors dark:bg-slate-800 dark:text-slate-400">
                <Twitter className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">
                <LinkIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <figure className="mb-8 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 aspect-[16/9] w-full">
          <img 
            src={newsItem.image} 
            alt={newsItem.title} 
            className="w-full h-full object-cover"
          />
        </figure>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none prose-slate dark:prose-invert prose-headings:font-bold prose-p:leading-relaxed prose-a:text-primary hover:prose-a:text-primary-dark"
          dangerouslySetInnerHTML={{ __html: newsItem.content || '<p>محتوى الخبر غير متوفر...</p>' }}
        />

        {/* Comments Section */}
        <CommentsSection itemId={id || 'news'} />
      </article>

      {/* Sidebar */}
      <aside className="lg:col-span-4 space-y-8">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-xl font-bold mb-5 flex items-center gap-2">
            <Share2 className="h-5 w-5 text-primary" />
            أخبار ذات صلة
          </h3>
          <div className="flex flex-col gap-4 divide-y divide-slate-100 dark:divide-slate-800/50">
            {relatedNews.map((news) => (
              <Link key={news.id} to={`/news/${news.id}`} className="group flex gap-3 pt-4 first:pt-0">
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                  <img src={news.image} alt={news.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-between">
                  <h4 className="text-sm font-bold line-clamp-2 group-hover:text-primary transition-colors">
                    {news.title}
                  </h4>
                  <span className="text-xs text-slate-500">{news.time}</span>
                </div>
              </Link>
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
    </div>
  );
}

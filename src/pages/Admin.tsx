import React, { useState } from 'react';
import { useNews } from '@/hooks/use-news';
import { Plus, Trash2, Edit, Loader2 } from 'lucide-react';
import { newsService } from '@/services/news.service';

export function Admin() {
  const { news, isLoading, isUsingMock, mutate } = useNews();
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Basic form state
  const [formData, setFormData] = useState({
    title: '',
    brief: '',
    content: '',
    image: '',
    category: '', // Actually needs a category ID in real API, but we'll use string for now
    isFeatured: false,
    isBreaking: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUsingMock) {
      alert('لا يمكن إضافة خبر في وضع البيانات التجريبية (No Database Connected)');
      return;
    }
    
    setIsSubmitting(true);
    try {
      // Create a slug from title
      const slug = formData.title.toLowerCase().replace(/ /g, '-');
      // Set dummy category and author if not using real auth yet
      await newsService.createNews({
        ...formData,
        slug,
        category: '64d4b8e8f8d9b8d7c0f1e2d3', // Example ID
        author: '64d4b8e8f8d9b8d7c0f1e2d3', // Example ID
      });
      alert('تمت الإضافة بنجاح');
      setIsAdding(false);
      mutate(); // Refresh the list
    } catch (error: any) {
      alert(error.response?.data?.message || 'Unauthorized or Database not connected');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string | number) => {
    if (isUsingMock) {
      alert('لا يمكن حذف خبر في وضع البيانات التجريبية');
      return;
    }
    if (window.confirm('هل أنت متأكد من الحذف؟')) {
      try {
        await newsService.deleteNews(id.toString());
        mutate();
      } catch (error: any) {
        alert(error.response?.data?.message || 'Error deleting');
      }
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
          {isUsingMock && (
            <p className="text-amber-600 dark:text-amber-500 font-medium text-sm mt-1">تنبيه: أنت الآن تستعرض بيانات تجريبية (قاعدة البيانات غير متصلة)</p>
          )}
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-bold text-white transition-colors hover:bg-primary-dark"
        >
          {isAdding ? 'إلغاء' : <><Plus className="h-4 w-4" /> إضافة خبر جديد</>}
        </button>
      </div>

      {isAdding && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold mb-4 border-b border-slate-100 pb-2 dark:border-slate-800">إضافة خبر جديد</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">عنوان الخبر</label>
                <input 
                  type="text" required
                  value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary dark:border-slate-700" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">رابط الصورة</label>
                <input 
                  type="url" required
                  value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})}
                  className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary dark:border-slate-700" 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">ملخص الخبر</label>
              <textarea 
                required rows={2}
                value={formData.brief} onChange={e => setFormData({...formData, brief: e.target.value})}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary dark:border-slate-700" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">محتوى الخبر</label>
              <textarea 
                required rows={6}
                value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary dark:border-slate-700" 
              />
            </div>

            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} className="rounded text-primary focus:ring-primary" />
                خبر مميز (Slider)
              </label>
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input type="checkbox" checked={formData.isBreaking} onChange={e => setFormData({...formData, isBreaking: e.target.checked})} className="rounded text-primary focus:ring-primary" />
                خبر عاجل
              </label>
            </div>

            <button 
              disabled={isSubmitting}
              className="mt-4 flex items-center justify-center gap-2 w-full sm:w-auto rounded-lg bg-primary px-6 py-2.5 font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-70"
            >
              {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : 'حفظ ونشر الخبر'}
            </button>
          </form>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        {isLoading ? (
           <div className="flex justify-center py-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="px-4 py-3 font-semibold text-start">الصورة</th>
                  <th className="px-4 py-3 font-semibold text-start">العنوان</th>
                  <th className="px-4 py-3 font-semibold text-start">التصنيف</th>
                  <th className="px-4 py-3 font-semibold text-start">تاريخ النشر</th>
                  <th className="px-4 py-3 font-semibold text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {news.map((item: any) => (
                  <tr key={item.id || item._id} className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-4 py-3">
                      <img src={item.image} alt={item.title} className="h-10 w-14 rounded object-cover" />
                    </td>
                    <td className="px-4 py-3 font-medium max-w-xs truncate">{item.title}</td>
                    <td className="px-4 py-3 text-slate-500">{item.category?.name || item.category || 'غير محدد'}</td>
                    <td className="px-4 py-3 text-slate-500">{item.date || item.time || new Date(item.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary dark:hover:bg-slate-700">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id || item._id)}
                          className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/30"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {news.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">لا يوجد أخبار حالياً</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

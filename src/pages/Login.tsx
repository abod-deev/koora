import { Link } from 'react-router-dom';

export function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-950">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-3xl text-white">
            ⚽
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">تسجيل الدخول</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            مرحباً بك مجدداً في كورة بلس
          </p>
        </div>
        
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">البريد الإلكتروني</label>
            <input 
              type="email" 
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">كلمة المرور</label>
              <Link to="#" className="text-xs font-semibold text-primary hover:underline">نسيت كلمة المرور؟</Link>
            </div>
            <input 
              type="password" 
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
              placeholder="••••••••"
            />
          </div>
          <button className="w-full rounded-lg bg-primary px-4 py-2.5 font-medium text-white shadow hover:bg-primary-dark transition-colors">
            دخول
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm">
          <Link to="/" className="font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">
            &rarr; العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

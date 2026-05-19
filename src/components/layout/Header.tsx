import { Moon, Sun, Menu, Search } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';

export function Header({ toggleSidebar }: { toggleSidebar: () => void }) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 md:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 md:hidden"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">فتح القائمة</span>
        </button>
        <div className="flex items-center gap-2 font-bold text-primary text-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">⚽</span>
          كورة بلس
        </div>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden relative md:block">
           <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
           <input 
             type="text" 
             placeholder="ابحث عن فريق، لاعب، بطولة..." 
             className="h-10 w-64 rounded-full border border-slate-200 bg-slate-50 pe-4 ps-10 text-sm outline-none focus:border-primary dark:border-slate-800 dark:bg-slate-900"
           />
        </div>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
}

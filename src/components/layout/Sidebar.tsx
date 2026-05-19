import { NavLink } from 'react-router-dom';
import { Home, Newspaper, CalendarDays, Users, User, Shield, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { name: 'الرئيسية', path: '/', icon: Home },
  { name: 'الأخبار', path: '/news', icon: Newspaper },
  { name: 'المباريات', path: '/matches', icon: CalendarDays },
  { name: 'الفرق', path: '/teams', icon: Users },
  { name: 'اللاعبين', path: '/players', icon: User },
];

const bottomLinks = [
  { name: 'لوحة التحكم', path: '/admin', icon: Shield },
  { name: 'تسجيل الدخول', path: '/login', icon: LogIn },
];

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar - translate-x-full in RTL moves it fully right out of bounds */}
      <aside
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex w-64 flex-col border-e border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-950 md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:translate-x-0",
          isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex-1 overflow-y-auto py-6">
          <nav className="space-y-1 px-3">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary dark:bg-primary/20"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  )
                }
              >
                <link.icon className="h-5 w-5" />
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
        
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <nav className="space-y-1">
             {bottomLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary dark:bg-primary/20"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  )
                }
              >
                <link.icon className="h-5 w-5" />
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

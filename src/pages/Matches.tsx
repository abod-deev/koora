import { useState, useMemo } from 'react';
import { useMatches } from '@/hooks/use-matches';
import { MatchCard } from '@/components/matches/MatchCard';
import { StandingsTable } from '@/components/matches/StandingsTable';
import { ChevronLeft, ChevronRight, Loader2, Trophy } from 'lucide-react';

export function Matches() {
  const [activeDate, setActiveDate] = useState('اليوم');
  const [activeLeague, setActiveLeague] = useState('الدوري الإنجليزي');
  
  const dates = [
    { label: 'الأمس', status: 'finished' },
    { label: 'اليوم', status: 'live' }, // using live for demonstration, ideally this would just be date=today
    { label: 'غداً', status: 'upcoming' }
  ];

  const activeStatus = dates.find(d => d.label === activeDate)?.status || 'live';
  
  // We use SWR for data fetching
  const { matches, isLoading } = useMatches(activeStatus);

  const leagues = ['الدوري الإنجليزي', 'الدوري الإسباني', 'الدوري الإيطالي', 'الدوري الألماني', 'الدوري السعودي'];

  return (
    <div className="space-y-8 pb-10">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black mb-2 flex items-center gap-2">
          مركز المباريات
        </h1>
        <p className="text-slate-500 dark:text-slate-400">تغطية مباشرة، نتائج، ومواعيد المباريات لأهم البطولات.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Matches Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Date Selector */}
          <div className="flex items-center justify-between rounded-xl bg-white p-2 shadow-sm border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
            <button className="p-2 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors dark:hover:bg-slate-800">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1 sm:gap-4">
              {dates.map(date => (
                <button
                  key={date.label}
                  onClick={() => setActiveDate(date.label)}
                  className={`px-4 sm:px-8 py-2 rounded-lg text-sm sm:text-base font-bold transition-all ${
                    activeDate === date.label 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  {date.label}
                </button>
              ))}
            </div>
            <button className="p-2 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors dark:hover:bg-slate-800">
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>

          {/* Real-time Indicator */}
          {activeDate === 'اليوم' && (
            <div className="flex items-center gap-2 px-1">
               <span className="relative flex h-3 w-3">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
               </span>
               <span className="text-sm font-bold text-slate-700 dark:text-slate-300">يتم تحديث النتائج تلقائياً</span>
            </div>
          )}

          {/* Matches List */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-primary">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p className="mt-4 text-slate-500 font-medium">جاري تحديث المباريات...</p>
            </div>
          ) : matches.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 bg-white rounded-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
              <p className="font-medium">لا توجد مباريات في الوقت الحالي.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((match: any) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          )}

        </div>

        {/* Sidebar Column - Standings */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
            <div className="border-b border-slate-100 p-4 dark:border-slate-800">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                جداول الترتيب
              </h3>
            </div>
            
            <div className="p-4 bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
              <select 
                title="League"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-bold shadow-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-800"
                value={activeLeague}
                onChange={(e) => setActiveLeague(e.target.value)}
              >
                {leagues.map(league => (
                  <option key={league} value={league}>{league}</option>
                ))}
              </select>
            </div>

            <StandingsTable league={activeLeague} />
            
            <div className="p-3 border-t border-slate-100 dark:border-slate-800 text-center text-xs font-medium text-slate-500">
              <span className="inline-block w-2 h-2 rounded-full bg-blue-500 ml-1"></span> دوري أبطال أوروبا
              <span className="inline-block w-2 h-2 rounded-full bg-red-500 ml-1 mr-4"></span> هبوط
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

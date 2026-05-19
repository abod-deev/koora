import { useMatches } from '@/hooks/use-matches';

export function MatchesBar() {
  const { matches, isLoading } = useMatches('live');

  if (isLoading) {
    return (
      <div className="flex w-full gap-4 overflow-x-hidden pb-4 pt-1 animate-pulse">
        {[1, 2, 3, 4].map(n => (
          <div key={n} className="min-w-[280px] h-[120px] rounded-xl bg-slate-200 dark:bg-slate-800"></div>
        ))}
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="flex w-full min-h-[120px] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 pt-1 pb-4">
        لا توجد مباريات جارية حالياً
      </div>
    );
  }

  return (
    <div className="flex w-full gap-4 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth">
      {matches.map((match) => {
        const isLive = match.status === 'live';
        return (
          <div key={match.id} className="flex min-w-[280px] shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900 cursor-pointer">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-600 dark:text-slate-300">{match.league}</span>
              <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-bold ${isLive ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-slate-100 dark:bg-slate-800'}`}>
                {isLive && <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse"></span>}
                {isLive ? `مباشر ${match.time}'` : match.status === 'finished' ? 'انتهت' : match.time}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              {/* Team 1 */}
              <div className="flex flex-col items-center gap-1 w-[80px]">
                <span className="text-3xl filter drop-shadow-sm">{match.team1Logo}</span>
                <span className="text-sm font-bold truncate w-full text-center">{match.team1}</span>
              </div>
              
              {/* Score or VS */}
              <div className="flex flex-col items-center justify-center min-w-[60px]">
                {match.status === 'upcoming' ? (
                  <span className="text-lg font-black text-slate-300 dark:text-slate-600">VS</span>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl font-black ${match.score1! > match.score2! ? 'text-primary' : ''}`}>{match.score1}</span>
                    <span className="text-lg font-black text-slate-300">-</span>
                    <span className={`text-2xl font-black ${match.score2! > match.score1! ? 'text-primary' : ''}`}>{match.score2}</span>
                  </div>
                )}
              </div>
              
              {/* Team 2 */}
              <div className="flex flex-col items-center gap-1 w-[80px]">
                <span className="text-3xl filter drop-shadow-sm">{match.team2Logo}</span>
                <span className="text-sm font-bold truncate w-full text-center">{match.team2}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

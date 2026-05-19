import { memo } from 'react';

interface MatchProps {
  match: {
    id: number | string;
    team1: string;
    team1Logo: string;
    score1: number | null;
    team2: string;
    team2Logo: string;
    score2: number | null;
    time: string;
    status: string;
    league: string;
    date: string;
  };
}

export const MatchCard = memo(({ match }: MatchProps) => {
  const isLive = match.status === 'live';
  
  return (
    <div className="flex flex-col rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-500">
        <span>{match.league}</span>
        {isLive ? (
          <span className="flex items-center gap-1.5 rounded-full bg-red-100 px-2 py-0.5 text-red-600 dark:bg-red-900/30 dark:text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse"></span>
            مباشر {match.time}'
          </span>
        ) : match.status === 'finished' ? (
          <span className="text-slate-400">انتهت</span>
        ) : (
          <span className="text-primary">{match.time}</span>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        {/* Team 1 */}
        <div className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-2xl dark:bg-slate-800">
            {match.team1Logo}
          </div>
          <span className="text-center text-sm font-bold sm:text-base">{match.team1}</span>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center justify-center">
          {match.status === 'upcoming' ? (
            <div className="text-xl font-black text-slate-300 dark:text-slate-700">VS</div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className={`text-2xl font-black sm:text-3xl ${match.score1! > match.score2! ? 'text-primary' : ''}`}>{match.score1}</span>
              <span className="text-xl font-black text-slate-300 dark:text-slate-700">-</span>
              <span className={`text-2xl font-black sm:text-3xl ${match.score2! > match.score1! ? 'text-primary' : ''}`}>{match.score2}</span>
            </div>
          )}
        </div>

        {/* Team 2 */}
        <div className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-2xl dark:bg-slate-800">
            {match.team2Logo}
          </div>
          <span className="text-center text-sm font-bold sm:text-base">{match.team2}</span>
        </div>
      </div>
    </div>
  );
});

MatchCard.displayName = 'MatchCard';

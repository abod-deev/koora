import { Loader2 } from 'lucide-react';
import { useStandings } from '@/hooks/use-matches';

interface StandingsTableProps {
  league: string;
}

export function StandingsTable({ league }: StandingsTableProps) {
  const { standings, isLoading } = useStandings(league);

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!standings || standings.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        لا توجد بيانات متاحة لهذا الدوري
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-start">
        <thead className="bg-slate-50 text-xs text-slate-500 dark:bg-slate-800/50">
          <tr>
            <th className="px-4 py-3 font-semibold text-start">المركز</th>
            <th className="px-4 py-3 font-semibold text-start">الفريق</th>
            <th className="px-2 py-3 font-semibold text-center">لعب</th>
            <th className="px-2 py-3 font-semibold text-center hidden sm:table-cell">فاز</th>
            <th className="px-2 py-3 font-semibold text-center hidden sm:table-cell">تعادل</th>
            <th className="px-2 py-3 font-semibold text-center hidden sm:table-cell">خسر</th>
            <th className="px-2 py-3 font-semibold text-center">فارق</th>
            <th className="px-4 py-3 font-black text-center text-slate-900 dark:text-white">نقاط</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {standings.map((team, idx) => (
            <tr 
              key={team.team} 
              className={`transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/30
                ${idx < 4 ? 'border-r-4 border-r-blue-500' : ''}
                ${idx >= standings.length - 3 ? 'border-r-4 border-r-red-500' : ''}
              `}
            >
              <td className="px-4 py-3 font-medium">{team.rank}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-base">{team.logo}</span>
                  <span className="font-bold">{team.team}</span>
                </div>
              </td>
              <td className="px-2 py-3 text-center text-slate-500">{team.played}</td>
              <td className="px-2 py-3 text-center text-slate-500 hidden sm:table-cell">{team.won}</td>
              <td className="px-2 py-3 text-center text-slate-500 hidden sm:table-cell">{team.drawn}</td>
              <td className="px-2 py-3 text-center text-slate-500 hidden sm:table-cell">{team.lost}</td>
              <td className="px-2 py-3 text-center text-slate-500" dir="ltr">{team.gd > 0 ? `+${team.gd}` : team.gd}</td>
              <td className="px-4 py-3 text-center font-black">{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

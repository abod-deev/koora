import { teamsData } from '@/lib/mock-data';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function Teams() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTeams = teamsData.filter(team => 
    team.name.includes(searchTerm) || team.league.includes(searchTerm)
  );

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-black mb-2">الأندية والفرق</h1>
          <p className="text-slate-500 dark:text-slate-400">دليل شامل لأهم أندية كرة القدم وإحصائياتها.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="ابحث عن فريق..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full sm:w-64 rounded-full border border-slate-200 bg-white px-4 pe-4 ps-10 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredTeams.map(team => (
          <Link 
            key={team.id} 
            to={`/teams/${team.id}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img 
                src={team.coverImage} 
                alt={team.name} 
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <div className="absolute bottom-4 flex w-full flex-col items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="text-4xl filter drop-shadow-md">{team.logo}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-center p-4 pt-6 relative">
              <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-slate-50 group-hover:text-primary transition-colors">
                {team.name}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">
                {team.league}
              </p>
              
              <div className="flex w-full justify-between rounded-lg bg-slate-50 p-3 text-center dark:bg-slate-800/50">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">لعب</div>
                  <div className="font-bold text-slate-700 dark:text-slate-300">{team.stats.played}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">فاز</div>
                  <div className="font-bold text-green-600 dark:text-green-500">{team.stats.won}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">نقاط</div>
                  <div className="font-black text-primary">{team.stats.points}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
        {filteredTeams.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            لم يتم العثور على فرق تطابق بحثك.
          </div>
        )}
      </div>
    </div>
  );
}

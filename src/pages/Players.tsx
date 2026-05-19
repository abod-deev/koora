import { playersData } from '@/lib/mock-data';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function Players() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlayers = playersData.filter(player => 
    player.name.includes(searchTerm) || player.teamName.includes(searchTerm)
  );

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-black mb-2">نجوم كرة القدم</h1>
          <p className="text-slate-500 dark:text-slate-400">دليل اللاعبين، إحصائياتهم، وآخر أخبارهم.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="ابحث عن لاعب..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full sm:w-64 rounded-full border border-slate-200 bg-white px-4 pe-4 ps-10 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredPlayers.map(player => (
          <Link 
            key={player.id} 
            to={`/players/${player.id}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img 
                src={player.image} 
                alt={player.name} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
              
              <div className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary/90 text-sm font-black text-white backdrop-blur-md">
                {player.number}
              </div>
              
              <div className="absolute bottom-0 p-4 w-full h-1/2 flex flex-col justify-end">
                <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                  {player.name}
                </h3>
                <div className="mt-1 flex items-center gap-2 text-sm text-slate-300">
                  <span>{player.teamName}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-500"></span>
                  <span>{player.position}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
        {filteredPlayers.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            لم يتم العثور على لاعبين يطابقون بحثك.
          </div>
        )}
      </div>
    </div>
  );
}

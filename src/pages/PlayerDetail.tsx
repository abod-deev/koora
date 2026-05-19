import { useParams, Link } from 'react-router-dom';
import { playersData, allNews, teamsData } from '@/lib/mock-data';
import { useEffect } from 'react';
import { ArrowRight, User, Shield, MapPin, Activity } from 'lucide-react';
import { NewsCard } from '@/components/news/NewsCard';

export function PlayerDetail() {
  const { id } = useParams();
  const playerItem = playersData.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    if (playerItem) {
      document.title = `${playerItem.name} | كورة بلس`;
    }
  }, [playerItem]);

  if (!playerItem) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
         <h1 className="text-3xl font-bold mb-4">اللاعب غير موجود</h1>
         <Link to="/players" className="text-primary hover:underline">العودة للاعبين</Link>
      </div>
    );
  }

  const team = teamsData.find(t => t.id === playerItem.teamId);
  const playerNews = allNews.filter(n => n.title.includes(playerItem.name) || n.brief.includes(playerItem.name)).slice(0, 2);

  return (
    <div className="pb-10 space-y-8">
      <Link to="/players" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors dark:text-slate-400">
        <ArrowRight className="h-4 w-4" />
        العودة للاعبين
      </Link>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-lg">
        <div className="absolute inset-0">
          <img src={playerItem.image} alt={playerItem.name} className="h-full w-full object-cover opacity-40 blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-end gap-6 p-8 md:p-12 md:pb-0">
          <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-t-3xl border-4 border-slate-900 bg-slate-800 md:h-64 md:w-64">
            <img src={playerItem.image} alt={playerItem.name} className="h-full w-full object-cover" />
            <div className="absolute bottom-2 start-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary font-black text-white shadow-lg">
              {playerItem.number}
            </div>
          </div>
          
          <div className="flex flex-col text-white pb-8">
            <h1 className="mb-2 text-4xl font-black md:text-5xl">{playerItem.name}</h1>
            <h2 className="mb-6 text-xl font-medium text-primary-200">
              {playerItem.position} &bull; {playerItem.teamName}
            </h2>
            
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                <MapPin className="h-4 w-4 text-primary-400" /> {playerItem.nationality}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                <User className="h-4 w-4 text-primary-400" /> العمر: {playerItem.age}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                <Activity className="h-4 w-4 text-primary-400" /> {playerItem.height}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold mb-4">نبذة عن اللاعب</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {playerItem.description}
            </p>
          </section>

          {playerNews.length > 0 && (
            <section>
              <h2 className="text-2xl font-black mb-6 border-b border-slate-200 pb-2 dark:border-slate-800">أخبار اللاعب</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {playerNews.map((news, idx) => (
                  <NewsCard key={news.id} news={news} index={idx} />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          {team && (
            <Link to={`/teams/${team.id}`} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow dark:border-slate-800 dark:bg-slate-900 group">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-50 text-4xl dark:bg-slate-800">
                {team.logo}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">النادي الحالي</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{team.name}</h3>
              </div>
            </Link>
          )}

          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
            <div className="border-b border-slate-100 p-5 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                إحصائيات اللاعب
              </h3>
            </div>
            
            <div className="p-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                <div className="text-sm text-slate-500 mb-1 font-medium">المشاركات</div>
                <div className="text-3xl font-black text-slate-900 dark:text-white">{playerItem.stats.appearances}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                <div className="text-sm text-slate-500 mb-1 font-medium">الأهداف</div>
                <div className="text-3xl font-black text-green-500">{playerItem.stats.goals}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                <div className="text-sm text-slate-500 mb-1 font-medium">صناعة</div>
                <div className="text-3xl font-black text-blue-500">{playerItem.stats.assists}</div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 col-span-2">
                <div className="flex items-center justify-between rounded-lg bg-yellow-50 px-4 py-3 dark:bg-yellow-900/20">
                   <div className="h-5 w-3.5 rounded bg-yellow-400"></div>
                   <span className="font-bold text-lg">{playerItem.stats.yellowCards}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-red-50 px-4 py-3 dark:bg-red-900/20">
                   <div className="h-5 w-3.5 rounded bg-red-500"></div>
                   <span className="font-bold text-lg">{playerItem.stats.redCards}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import { useParams, Link } from 'react-router-dom';
import { teamsData, playersData, allNews } from '@/lib/mock-data';
import { useEffect } from 'react';
import { ArrowRight, Calendar, MapPin, User, Trophy, PlayCircle } from 'lucide-react';
import { NewsCard } from '@/components/news/NewsCard';

export function TeamDetail() {
  const { id } = useParams();
  const teamItem = teamsData.find(t => t.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    if (teamItem) {
      document.title = `${teamItem.name} | كورة بلس`;
    }
  }, [teamItem]);

  if (!teamItem) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
         <h1 className="text-3xl font-bold mb-4">الفريق غير موجود</h1>
         <Link to="/teams" className="text-primary hover:underline">العودة للفرق</Link>
      </div>
    );
  }

  // Players in this team
  const teamPlayers = playersData.filter(p => p.teamId === teamItem.id);
  // Related news
  const teamNews = allNews.filter(n => n.category === teamItem.name || n.title.includes(teamItem.name)).slice(0, 3);

  return (
    <div className="pb-10 space-y-8">
      {/* Back button */}
      <Link to="/teams" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors dark:text-slate-400">
        <ArrowRight className="h-4 w-4" />
        العودة للفرق
      </Link>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-lg">
        <div className="absolute inset-0">
          <img src={teamItem.coverImage} alt={teamItem.name} className="h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 p-8 md:p-12 text-center md:text-start">
          <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-3xl bg-white/10 p-4 text-7xl shadow-2xl backdrop-blur-md border border-white/20">
            {teamItem.logo}
          </div>
          <div className="flex flex-col text-white">
            <h1 className="mb-2 text-4xl font-black md:text-5xl">{teamItem.name}</h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <Trophy className="h-4 w-4" /> {teamItem.league}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <Calendar className="h-4 w-4" /> تأسس: {teamItem.established}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <MapPin className="h-4 w-4" /> {teamItem.stadium}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <User className="h-4 w-4" /> المدرب: {teamItem.coach}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">نبذة عن الفريق</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {teamItem.description}
            </p>
          </section>

          {teamPlayers.length > 0 && (
            <section>
              <h2 className="text-2xl font-black mb-6">أبرز اللاعبين</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {teamPlayers.map(player => (
                  <Link 
                    key={player.id} 
                    to={`/players/${player.id}`}
                    className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-3 shadow-sm hover:shadow-md transition-shadow dark:border-slate-800 dark:bg-slate-900 group"
                  >
                    <div className="h-16 w-16 overflow-hidden rounded-lg bg-slate-100">
                      <img src={player.image} alt={player.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{player.name}</h3>
                      <p className="text-sm text-slate-500">{player.position}</p>
                    </div>
                    <div className="ms-auto flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 font-bold text-slate-400 dark:bg-slate-800">
                      {player.number}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {teamNews.length > 0 && (
            <section>
              <h2 className="text-2xl font-black mb-6 border-b border-slate-200 pb-2 dark:border-slate-800">أخبار الفريق</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {teamNews.map((news, idx) => (
                  <NewsCard key={news.id} news={news} index={idx} />
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
            <div className="border-b border-slate-100 p-5 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <PlayCircle className="h-5 w-5 text-primary" />
                إحصائيات الموسم
              </h3>
            </div>
            
            <div className="p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/50">
                <span className="text-slate-500 font-medium">مباريات لعبها</span>
                <span className="text-xl font-bold">{teamItem.stats.played}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/50">
                <span className="text-slate-500 font-medium">فوز</span>
                <span className="text-xl font-bold text-green-500">{teamItem.stats.won}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/50">
                <span className="text-slate-500 font-medium">تعادل</span>
                <span className="text-xl font-bold text-slate-700 dark:text-slate-300">{teamItem.stats.drawn}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/50">
                <span className="text-slate-500 font-medium">خسارة</span>
                <span className="text-xl font-bold text-red-500">{teamItem.stats.lost}</span>
              </div>
              <div className="flex justify-between items-center py-2 pt-4">
                <span className="text-slate-900 dark:text-white font-bold">النقاط الإجمالية</span>
                <span className="text-3xl font-black text-primary">{teamItem.stats.points}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

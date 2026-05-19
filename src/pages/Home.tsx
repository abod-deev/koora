import { Helmet } from 'react-helmet-async';
import { BreakingNews } from '@/components/home/BreakingNews';
import { HeroSlider } from '@/components/home/HeroSlider';
import { MatchesBar } from '@/components/home/MatchesBar';
import { LatestNews } from '@/components/home/LatestNews';
import { HomeSidebar } from '@/components/home/HomeSidebar';

export function Home() {
  return (
    <>
      <Helmet>
        <title>كورة بلس | الرئيسية</title>
        <meta name="description" content="كورة بلس - الأخبار العاجلة، ملخصات المباريات، والنتائج المباشرة للبطولات المحلية والعالمية." />
        <link rel="canonical" href="https://koora-plus.com/" />
      </Helmet>
      
      <div className="flex flex-col space-y-6 md:space-y-8 pb-10">
        <BreakingNews />
        
        <MatchesBar />
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8 flex flex-col gap-8 md:gap-10">
            <HeroSlider />
            <LatestNews />
          </div>
          
          <div className="lg:col-span-4">
            <HomeSidebar />
          </div>
        </div>
      </div>
    </>
  );
}


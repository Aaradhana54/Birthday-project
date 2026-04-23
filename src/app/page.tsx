import Header from '@/components/layout/header';
import HeroSection from '@/components/hero-section';
import ContentRow from '@/components/content-row';
import BondSection from '@/components/bond-section';
import Footer from '@/components/layout/footer';
import Confetti from '@/components/confetti';
import { continueWatching, topPicks, popularSeasons } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Confetti />
        <HeroSection />
        <div className="space-y-12 md:space-y-16 lg:space-y-24 py-12 md:py-16 lg:py-24">
          <ContentRow title="Continue Watching" episodes={continueWatching} />
          <ContentRow title="Top Picks For You" episodes={topPicks} />
          {popularSeasons.map((season) => (
            <ContentRow
              key={season.id}
              title={`Season ${season.seasonNumber}: ${season.title}`}
              episodes={season.episodes}
            />
          ))}
          <BondSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

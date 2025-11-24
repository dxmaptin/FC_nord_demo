import Layout from '../src/components/Layout';
import Hero from '../src/components/Hero';
import MatchSection from '../src/components/MatchSection';
import NewsSection from '../src/components/NewsSection';
import StandingsSection from '../src/components/StandingsSection';
import VideoSection from '../src/components/VideoSection';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <MatchSection />
      <NewsSection />
      <VideoSection />
      <StandingsSection />
    </Layout>
  );
}


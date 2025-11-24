import Layout from '../components/Layout';
import Hero from '../components/Hero';
import MatchSection from '../components/MatchSection';
import NewsSection from '../components/NewsSection';
import StandingsSection from '../components/StandingsSection';
import VideoSection from '../components/VideoSection';

const Home = () => {
    return (
        <Layout>
            <Hero />
            <MatchSection />
            <NewsSection />
            <VideoSection />
            <StandingsSection />
        </Layout>
    );
};

export default Home;

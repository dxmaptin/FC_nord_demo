import Layout from '../components/Layout';
import MatchCard from '../components/MatchCard';
import { matches } from '../data/mockData';

const Tickets = () => {
    return (
        <Layout>
            <div className="container" style={{ padding: '40px 20px' }}>
                <h1 style={{
                    fontSize: '48px',
                    fontWeight: '900',
                    marginBottom: '40px',
                    textTransform: 'uppercase',
                    letterSpacing: '-1px'
                }}>
                    Upcoming <span className="text-gradient">Matches</span>
                </h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '30px'
                }}>
                    {/* --- PASTE YOUR SDK CODE HERE --- */}
                    {/* If you want to replace the existing matches, delete the code below this line */}

                    {matches.map(match => (
                        <MatchCard key={match.id} match={match} />
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Tickets;

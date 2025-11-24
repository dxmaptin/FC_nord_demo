import Layout from '../../src/components/Layout';
import MatchCard from '../../src/components/MatchCard';
import { matches } from '../../src/data/mockData';

export default function Tickets() {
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
          {matches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </div>
    </Layout>
  );
}


import Layout from '../components/Layout';
import TicketView from '../components/TicketView';
import CollectibleBadge from '../components/CollectibleBadge';
import { myTickets, rewards } from '../data/mockData';

const Wallet = () => {
    // Filter only digital badges for the wallet view
    const myBadges = rewards.filter(r => r.type === 'digital');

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
                    My <span className="text-gradient">Wallet</span>
                </h1>

                <section style={{ marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px', textTransform: 'uppercase' }}>
                        Active Tickets
                    </h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px' }}>
                        {myTickets.map(ticket => (
                            <TicketView key={ticket.id} ticket={ticket} />
                        ))}
                    </div>
                </section>

                <section>
                    <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px', textTransform: 'uppercase' }}>
                        My Collectibles
                    </h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                        {myBadges.map(badge => (
                            <CollectibleBadge key={badge.id} badge={badge} />
                        ))}
                        {/* Add some dummy badges to look fuller */}
                        <CollectibleBadge badge={{ name: 'Season Opener', type: 'Event', image: 'https://images.unsplash.com/photo-1533481405265-e9ce0c444735?q=80&w=2940&auto=format&fit=crop' }} />
                        <CollectibleBadge badge={{ name: 'Loyalty V', type: 'Status', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2874&auto=format&fit=crop' }} />
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Wallet;

import Layout from '../components/Layout';
import { rewards } from '../data/mockData';

const Rewards = () => {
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
                    Fan <span className="text-gradient">Rewards</span>
                </h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '30px'
                }}>
                    {rewards.map(item => (
                        <div key={item.id} style={{
                            background: 'var(--color-dark-gray)',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            border: '1px solid rgba(255,255,255,0.05)',
                            transition: 'var(--transition-medium)'
                        }}>
                            <div style={{
                                height: '200px',
                                backgroundImage: `url(${item.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                position: 'relative'
                            }}>
                                <span style={{
                                    position: 'absolute',
                                    top: '12px',
                                    right: '12px',
                                    background: 'var(--color-primary-yellow)',
                                    color: 'black',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    fontSize: '12px',
                                    fontWeight: '700'
                                }}>
                                    {item.cost} PTS
                                </span>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>{item.name}</h3>
                                <p style={{ fontSize: '12px', color: 'var(--color-text-gray)', marginBottom: '20px', textTransform: 'uppercase' }}>
                                    {item.type} Reward
                                </p>
                                <button style={{
                                    width: '100%',
                                    padding: '12px',
                                    background: 'transparent',
                                    border: '1px solid var(--color-primary-red)',
                                    color: 'white',
                                    borderRadius: '4px',
                                    fontWeight: '700',
                                    textTransform: 'uppercase',
                                    cursor: 'pointer',
                                    transition: 'var(--transition-fast)'
                                }}
                                    onMouseOver={(e) => {
                                        e.target.style.background = 'var(--color-primary-red)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.background = 'transparent';
                                    }}
                                >
                                    Redeem
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Rewards;

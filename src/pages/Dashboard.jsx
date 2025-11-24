import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Trophy, Target, LogOut } from 'lucide-react';
import Layout from '../components/Layout';
import TicketView from '../components/TicketView';
import CollectibleBadge from '../components/CollectibleBadge';
import QuestCard from '../components/QuestCard';
import { userProfile, myTickets, rewards, quests } from '../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('quests');
    const myBadges = rewards.filter(r => r.type === 'digital');

    const tabVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
    };

    return (
        <Layout>
            <div className="dashboard-header">
                <div className="container dashboard-header-content">
                    <div className="profile-section">
                        <img src={userProfile.avatar} alt={userProfile.name} className="profile-avatar" />
                        <div className="profile-info">
                            <h1 className="profile-name">{userProfile.name}</h1>
                            <p className="profile-meta">Member since {userProfile.memberSince} • {userProfile.level}</p>
                        </div>
                    </div>
                    <div className="points-display">
                        <span className="points-label">Available Points</span>
                        <span className="points-value">{userProfile.points}</span>
                    </div>
                </div>
            </div>

            <div className="container dashboard-content">
                <div className="dashboard-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'tickets' ? 'active' : ''}`}
                        onClick={() => setActiveTab('tickets')}
                    >
                        <Ticket size={18} /> My Tickets
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'quests' ? 'active' : ''}`}
                        onClick={() => setActiveTab('quests')}
                    >
                        <Target size={18} /> Active Quests
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'collection' ? 'active' : ''}`}
                        onClick={() => setActiveTab('collection')}
                    >
                        <Trophy size={18} /> My Collection
                    </button>
                </div>

                <div className="dashboard-panel">
                    <AnimatePresence mode="wait">
                        {activeTab === 'tickets' && (
                            <motion.div
                                key="tickets"
                                variants={tabVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="tickets-grid"
                            >
                                {myTickets.map(ticket => (
                                    <TicketView key={ticket.id} ticket={ticket} />
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'quests' && (
                            <motion.div
                                key="quests"
                                variants={tabVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="quests-grid"
                            >
                                {quests.map(quest => (
                                    <QuestCard key={quest.id} quest={quest} />
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'collection' && (
                            <motion.div
                                key="collection"
                                variants={tabVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="collection-grid"
                            >
                                {myBadges.map(badge => (
                                    <CollectibleBadge key={badge.id} badge={badge} />
                                ))}
                                {/* Dummy badges */}
                                <CollectibleBadge badge={{ name: 'Season Opener', type: 'Event', image: 'https://images.unsplash.com/photo-1533481405265-e9ce0c444735?q=80&w=2940&auto=format&fit=crop' }} />
                                <CollectibleBadge badge={{ name: 'Loyalty V', type: 'Status', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2874&auto=format&fit=crop' }} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;

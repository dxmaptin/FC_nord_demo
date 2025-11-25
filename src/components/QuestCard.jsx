'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Circle, Trophy } from 'lucide-react';
import './QuestCard.css';

const QuestCard = ({ quest }) => {
    return (
        <motion.div
            className="quest-card"
            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="quest-image" style={{ backgroundImage: `url(${quest.image})` }}>
                <div className="quest-sponsor">
                    <span className="sponsored-by">Sponsored by</span>
                    <img src={quest.sponsorLogo} alt={quest.sponsor} className="sponsor-logo" />
                </div>
                <div className={`quest-status ${quest.status}`}>
                    {quest.status === 'completed' ? <CheckCircle size={14} /> : <Circle size={14} />}
                    <span>{quest.status}</span>
                </div>
            </div>

            <div className="quest-content">
                <h3 className="quest-title">{quest.title}</h3>
                <p className="quest-description">{quest.description}</p>

                <div className="quest-progress-container">
                    <div className="quest-progress-bar">
                        <div
                            className="quest-progress-fill"
                            style={{ width: `${quest.progress}%` }}
                        ></div>
                    </div>
                    <span className="quest-progress-text">{quest.progress}%</span>
                </div>

                <div className="quest-footer">
                    <div className="quest-reward">
                        <Trophy size={16} color="var(--color-primary-yellow)" />
                        <span>{quest.reward}</span>
                    </div>
                    <button className={`btn-quest ${quest.status === 'completed' ? 'completed' : ''}`}>
                        {quest.status === 'completed' ? 'Completed' : 'Start Quest'}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default QuestCard;

'use client';

import { motion } from 'framer-motion';
import './CollectibleBadge.css';

const CollectibleBadge = ({ badge }) => {
    return (
        <motion.div
            className="collectible-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
            <div className="badge-inner">
                <div className="badge-front">
                    <img src={badge.image} alt={badge.name} className="badge-image" />
                </div>
                <div className="badge-back">
                    <p className="badge-name">{badge.name}</p>
                    <p className="badge-type">{badge.type}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default CollectibleBadge;

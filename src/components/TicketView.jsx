'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone } from 'lucide-react';
import './TicketView.css';

const TicketView = ({ ticket }) => {
    const [qrCodeUrl, setQrCodeUrl] = useState(ticket.qrCode);
    const [lastRefresh, setLastRefresh] = useState(Date.now());

    useEffect(() => {
        const interval = setInterval(() => {
            const timestamp = Date.now();
            setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${ticket.id}-${timestamp}`);
            setLastRefresh(timestamp);
        }, 30000); // Refresh every 30 seconds

        return () => clearInterval(interval);
    }, [ticket.id]);

    return (
        <motion.div
            className="ticket-view"
            whileHover={{
                y: -10,
                rotate: 2,
                boxShadow: '0 20px 40px rgba(228, 34, 35, 0.5)'
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="ticket-header">
                <span className="ticket-type">Match Ticket</span>
                <span className="ticket-id">#{ticket.id}</span>
            </div>
            <div className="ticket-body">
                <div className="ticket-match-info">
                    <h3 className="ticket-opponent">vs {ticket.opponent}</h3>
                    <div className="ticket-meta">
                        <span>{ticket.date}</span>
                        <span>{ticket.time}</span>
                    </div>
                    <p className="ticket-venue">{ticket.venue}</p>
                </div>
                <div className="ticket-seat-info">
                    <p>{ticket.seat}</p>
                </div>
            </div>
            <div className="ticket-footer">
                <div className="ticket-qr-container">
                    <div className="ticket-qr">
                        <img src={qrCodeUrl} alt="Dynamic QR Code" key={lastRefresh} />
                    </div>
                    <div className="qr-timer">
                        <div className="qr-timer-bar" key={lastRefresh}></div>
                    </div>
                </div>
                <p className="ticket-scan-hint">Scan at gate</p>

                <button className="btn-nfc">
                    <Smartphone size={16} />
                    Add to Wallet
                </button>
            </div>
        </motion.div>
    );
};

export default TicketView;

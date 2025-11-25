'use client';

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section className="hero">
            <div className="hero-content container">
                <div className="match-info">
                    <div className="match-header">
                        <div className="team-logo-large">
                            <img src="/assets/logo.png" alt="FCN" />
                        </div>
                        <div className="match-details">
                            <span className="match-date">SØNDAG 23. NOV</span>
                            <span className="match-time">16:00</span>
                            <div className="match-teams">
                                <h1>FC Nordsjælland</h1>
                                <span className="vs-badge">VS</span>
                                <h1>FC Fredericia</h1>
                            </div>
                        </div>
                        <div className="team-logo-large">
                            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/3/38/FC_Fredericia_logo.svg/1200px-FC_Fredericia_logo.svg.png" alt="FC Fredericia" />
                        </div>
                    </div>

                    <div className="hero-cta">
                        <h2>{t.hero.buyTicket}</h2>
                        <Link to="/tickets" className="btn-primary">
                            {t.hero.cta} <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="hero-overlay"></div>
            <img
                src="/assets/team_lineup.jpg"
                alt="Match Background"
                className="hero-bg"
            />
        </section>
    );
};

export default Hero;

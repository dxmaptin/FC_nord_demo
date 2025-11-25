'use client';

import { ArrowRight, Trophy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './MatchSection.css';

const MatchSection = () => {
    const { t } = useLanguage();

    return (
        <section className="match-section section-padding">
            <div className="container">
                <div className="match-grid">
                    {/* Previous Match */}
                    <div className="match-card">
                        <div className="card-header">
                            <h3>{t.matches.previous}</h3>
                            <a href="#" className="link-arrow">{t.matches.results} <ArrowRight size={14} /></a>
                        </div>
                        <div className="match-content">
                            <div className="team">
                                <img src="/assets/logo.png" alt="FCN" />
                                <span>FCN</span>
                            </div>
                            <div className="score-info">
                                <span className="match-date-small">søndag 23. november</span>
                                <span className="score">5:0</span>
                            </div>
                            <div className="team">
                                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/3/38/FC_Fredericia_logo.svg/1200px-FC_Fredericia_logo.svg.png" alt="FCF" />
                                <span>FCF</span>
                            </div>
                        </div>
                        <a href="#" className="btn-match-center">{t.matches.matchCenter}</a>
                    </div>

                    {/* Next Match (Highlighted) */}
                    <div className="match-card highlight">
                        <div className="card-header">
                            <h3 className="text-red">{t.matches.next}</h3>
                            <a href="#" className="link-arrow">{t.matches.program} <ArrowRight size={14} /></a>
                        </div>
                        <div className="match-content">
                            <div className="team">
                                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/7/7d/FC_Midtjylland_logo.svg/1200px-FC_Midtjylland_logo.svg.png" alt="FCM" />
                                <span>FCM</span>
                            </div>
                            <div className="score-info">
                                <span className="match-date-small">søndag 30. november</span>
                                <span className="time-large">23:00</span>
                            </div>
                            <div className="team">
                                <img src="/assets/logo.png" alt="FCN" />
                                <span>FCN</span>
                            </div>
                        </div>
                        <a href="#" className="btn-match-center filled">{t.matches.matchCenter}</a>
                    </div>

                    {/* Upcoming Match */}
                    <div className="match-card">
                        <div className="card-header">
                            <h3>{t.matches.upcoming}</h3>
                            <a href="#" className="link-arrow">{t.matches.program} <ArrowRight size={14} /></a>
                        </div>
                        <div className="trophy-icon">
                            <Trophy size={24} color="#FDB913" />
                        </div>
                        <div className="match-content">
                            <div className="team">
                                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/7/7d/FC_Midtjylland_logo.svg/1200px-FC_Midtjylland_logo.svg.png" alt="FCM" />
                                <span>FCM</span>
                            </div>
                            <div className="score-info">
                                <span className="match-date-small">fredag 5. december</span>
                                <span className="time-large">02:00</span>
                            </div>
                            <div className="team">
                                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/c/ce/FC_Nordsj%C3%A6lland_logo.svg/1200px-FC_Nordsj%C3%A6lland_logo.svg.png" alt="FCN" />
                                <span>FCN</span>
                            </div>
                        </div>
                        <a href="#" className="btn-match-center">{t.matches.matchCenter}</a>
                    </div>
                </div>

                <div className="pagination-dots">
                    <span className="dot active"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot red"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>
        </section>
    );
};

export default MatchSection;

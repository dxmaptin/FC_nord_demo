'use client';

import { ArrowRight, Tv } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './VideoSection.css';

const VideoSection = () => {
    const { t } = useLanguage();

    return (
        <section className="video-section">
            <div className="video-bg-container">
                <img
                    src="/assets/team_group.jpg"
                    alt="Ballet Collaboration"
                    className="video-bg"
                />
                <div className="video-overlay"></div>
            </div>

            <div className="container video-content">
                <h2 className="video-title">{t.video.title}</h2>
                <p className="video-description">
                    {t.video.desc}
                </p>
                <a href="#" className="btn-primary btn-video">
                    {t.video.cta} <ArrowRight size={16} />
                </a>
            </div>

            <div className="video-inset">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" alt="Preview" />
            </div>
        </section>
    );
};

export default VideoSection;

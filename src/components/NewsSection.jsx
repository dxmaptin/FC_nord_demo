'use client';

import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './NewsSection.css';

const NewsSection = () => {
    const { t } = useLanguage();
    const news = [
        {
            id: 1,
            category: 'SUPERLIGA',
            title: 'Truppen til hjemmekampen mod FC Fredericia',
            date: '23.11.2025',
            image: '/assets/team_huddle.jpg',
            large: true
        },
        {
            id: 2,
            category: 'SUPERLIGA',
            title: 'Første gang FC Fredericia er på besøg 🏟️ Programmet er klar',
            date: '21.11.2025',
            image: '/assets/player_action.jpg',
            large: false
        },
        {
            id: 3,
            category: 'KLUBBEN',
            title: 'FC Nordsjælland og Marie Kruses Skole indgår samarbejdsaftale',
            date: '20.11.2025',
            image: '/assets/player_portrait.jpg',
            large: false
        }
    ];

    return (
        <section className="news-section section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>{t.news.title}</h2>
                </div>
                <div className="news-grid">
                    {news.map((item) => (
                        <div key={item.id} className={`news-card ${item.large ? 'large' : ''}`}>
                            <div className="news-image-container">
                                <img src={item.image} alt={item.title} className="news-image" />
                                <span className="news-category">{item.category}</span>
                            </div>
                            <div className="news-content">
                                <h3>{item.title}</h3>
                                <span className="news-date">{item.date}</span>
                            </div>
                            <div className="news-overlay"></div>
                        </div>
                    ))}
                </div>
                <div className="news-grid second-row">
                    <div className="news-card">
                        <div className="news-image-container">
                            <img src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2070&auto=format&fit=crop" alt="News" className="news-image" />
                            <span className="news-category">A-LIGA</span>
                        </div>
                        <div className="news-content">
                            <h3>A-Liga Highlights: HB Køge - FC Nordsjælland</h3>
                            <span className="news-date">18.11.2025</span>
                        </div>
                        <div className="news-overlay"></div>
                    </div>
                    <div className="news-card">
                        <div className="news-image-container">
                            <img src="https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1931&auto=format&fit=crop" alt="News" className="news-image" />
                            <span className="news-category">KLUBBEN</span>
                        </div>
                        <div className="news-content">
                            <h3>FC Nordsjælland og det store fællesskab</h3>
                            <span className="news-date">17.11.2025</span>
                        </div>
                        <div className="news-overlay"></div>
                    </div>
                    <div className="news-card">
                        <div className="news-image-container">
                            <img src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2070&auto=format&fit=crop" alt="News" className="news-image" />
                            <span className="news-category">SUPERLIGA</span>
                        </div>
                        <div className="news-content">
                            <h3>Juho Lähteenmäki forlænger til sommeren 2030</h3>
                            <span className="news-date">12.11.2025</span>
                        </div>
                        <div className="news-overlay"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;

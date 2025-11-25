'use client';

import Link from 'next/link';
import { Search, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar = () => {
    const { t, language, toggleLanguage } = useLanguage();

    return (
        <header className="header">
            <div className="top-bar">
                <div className="container top-bar-content">
                    <div className="top-links">
                        <a href="#" className="top-link">{t.nav.tickets}</a>
                        <Link href="/events" className="top-link">{t.nav.seasonCard}</Link>
                        <a href="#" className="top-link">{t.nav.newsletter}</a>
                        <a href="#" className="top-link">{t.nav.contact}</a>
                        <button onClick={toggleLanguage} className="lang-toggle">
                            <Globe size={12} />
                            <span>{language === 'da' ? 'EN' : 'DA'}</span>
                        </button>
                    </div>
                </div>
            </div>
            <nav className="navbar">
                <div className="container navbar-content">
                    <Link href="/" className="logo">
                        <div className="logo-crest">
                            <img src="/assets/logo.png" alt="FCN Logo" />
                        </div>
                    </Link>

                    <div className="nav-links">
                        <Link href="/" className="nav-link">{t.nav.team}</Link>
                        <Link href="/matches" className="nav-link">{t.nav.matches}</Link>
                        <Link href="/shop" className="nav-link">{t.nav.shop}</Link>
                        <Link href="/news" className="nav-link">{t.nav.news}</Link>
                        <Link href="/club" className="nav-link">{t.nav.club}</Link>
                        <Link href="/matchday" className="nav-link">{t.nav.matchday}</Link>
                        <Link href="/partners" className="nav-link">{t.nav.partners}</Link>
                        <Link href="/academy" className="nav-link">{t.nav.academy}</Link>
                        <Link href="/fcn-play" className="nav-link">{t.nav.fcnPlay}</Link>
                    </div>

                    <div className="nav-actions">
                        <Link href="/dashboard" className="nav-profile-link">
                            <img src="/assets/player_portrait.jpg" alt="Profile" className="nav-profile-pic" />
                        </Link>
                        <button className="search-btn">
                            <Search size={20} color="white" />
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;

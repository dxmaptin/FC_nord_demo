import { Link } from 'react-router-dom';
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
                        <a href="#" className="top-link">{t.nav.seasonCard}</a>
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
                    <Link to="/" className="logo">
                        <div className="logo-crest">
                            <img src="/assets/logo.png" alt="FCN Logo" />
                        </div>
                    </Link>

                    <div className="nav-links">
                        <Link to="/" className="nav-link">{t.nav.team}</Link>
                        <Link to="/matches" className="nav-link">{t.nav.matches}</Link>
                        <Link to="/shop" className="nav-link">{t.nav.shop}</Link>
                        <Link to="/news" className="nav-link">{t.nav.news}</Link>
                        <Link to="/club" className="nav-link">{t.nav.club}</Link>
                        <Link to="/matchday" className="nav-link">{t.nav.matchday}</Link>
                        <Link to="/partners" className="nav-link">{t.nav.partners}</Link>
                        <Link to="/academy" className="nav-link">{t.nav.academy}</Link>
                        <Link to="/fcn-play" className="nav-link">{t.nav.fcnPlay}</Link>
                    </div>

                    <div className="nav-actions">
                        <Link to="/dashboard" className="nav-profile-link">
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

'use client';

import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src="/assets/logo.png" alt="FCN" className="footer-logo" />
                        <div className="footer-address">
                            <p>Right to Dream Park</p>
                            <p>Idrætsvænget 2</p>
                            <p>3520 Farum</p>
                            <p>CVR: 26442766</p>
                        </div>
                        <div className="social-links">
                            <a href="#" className="social-link"><Facebook size={20} /></a>
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                            <a href="#" className="social-link"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <div className="link-column">
                            <h4>{t.footer.tickets}</h4>
                            <a href="#">{t.footer.buyTicket}</a>
                            <a href="#">{t.footer.seasonCard}</a>
                            <a href="#">{t.footer.subscription}</a>
                            <a href="#">{t.footer.terms}</a>
                        </div>
                        <div className="link-column">
                            <h4>{t.footer.club}</h4>
                            <a href="#">{t.footer.about}</a>
                            <a href="#">{t.footer.rtd}</a>
                            <a href="#">{t.footer.contact}</a>
                            <a href="#">{t.footer.job}</a>
                            <a href="#">{t.footer.press}</a>
                        </div>
                        <div className="link-column">
                            <h4>{t.footer.fans}</h4>
                            <a href="#">{t.footer.app}</a>
                            <a href="#">{t.footer.faninfo}</a>
                            <a href="#">{t.footer.wildTigers}</a>
                        </div>
                    </div>
                </div>

                <div className="footer-sponsors">
                    <div className="sponsor-row">
                        <span className="sponsor-text">{t.footer.mainPartners}</span>
                        <div className="sponsor-logos">
                            <span className="sponsor-placeholder">DHL</span>
                            <span className="sponsor-placeholder">NIKE</span>
                            <span className="sponsor-placeholder">ARBEJDERNES LANDSBANK</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} FC Nordsjælland. {t.footer.rights}</p>
                    <div className="bottom-links">
                        <a href="#">{t.footer.privacy}</a>
                        <a href="#">{t.footer.cookie}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

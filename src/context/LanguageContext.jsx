'use client';

import { createContext, useState, useContext } from 'react';
import { da } from '../locales/da';
import { en } from '../locales/en';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('da');
    const translations = language === 'da' ? da : en;

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'da' ? 'en' : 'da');
    };

    return (
        <LanguageContext.Provider value={{ language, t: translations, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);

'use client';
import { useState } from 'react';
import { zodiacSigns } from '@/data/zodiacSigns';
import { horoscopes } from '@/data/horoscopes';
import HoroscopeTabs from './HoroscopeTabs';
import HoroscopeCard from './HoroscopeCard';
import styles from './HoroscopeSection.module.css';

export default function HoroscopeSection() {
    const [activeTab, setActiveTab] = useState('daily');

    return (
        <section className={styles.horoscopeSection} aria-labelledby="horoscope-title">
            <div className="container">
                <div className={styles.header}>
                    <h2 id="horoscope-title" className="section-title">Free Daily Horoscope</h2>
                    <p className="section-subtitle">Get accurate predictions based on your zodiac sign</p>
                </div>

                <HoroscopeTabs activeTab={activeTab} onTabChange={setActiveTab} />

                <div 
                    key={activeTab} 
                    className={styles.grid}
                    role="tabpanel"
                    id={`horoscope-${activeTab}`}
                    aria-labelledby={`tab-${activeTab}`}
                >
                    {zodiacSigns.map((sign) => (
                        <HoroscopeCard
                            key={sign.id}
                            zodiacSign={sign.name}
                            zodiacIcon={sign.symbol}
                            dateRange={sign.dateRange}
                            content={horoscopes[activeTab][sign.id]}
                            signId={sign.id}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { zodiacSigns } from '@/data/zodiacSigns';
import { horoscopes } from '@/data/horoscopes';
import styles from './page.module.css';

export default function HoroscopeDetailPage() {
    const params = useParams();
    const signId = params.sign;
    const sign = zodiacSigns.find(s => s.id === signId);
    const [activeTab, setActiveTab] = useState('daily');

    if (!sign) return <div className="container">Sign not found</div>;

    const prediction = horoscopes[activeTab][signId];

    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container flex-center" style={{ justifyContent: 'flex-start', gap: '30px' }}>
                    <div className={styles.heroSymbol}>{sign.symbol}</div>
                    <div className={styles.heroText}>
                        <h1 className={styles.title}>{sign.name} Horoscope</h1>
                        <p className={styles.subtitle}>{sign.dateRange} | {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Prediction</p>
                    </div>
                </div>
            </div>

            <div className={styles.main}>
                <div className="container">
                    <div className={styles.layout}>
                        <div className={styles.contentCol}>
                            <div className={styles.tabs}>
                                {['daily', 'weekly', 'monthly'].map(tab => (
                                    <button
                                        key={tab}
                                        className={`${styles.tabBtn} ${activeTab === tab ? styles.active : ''}`}
                                        onClick={() => setActiveTab(tab)}
                                    >
                                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                    </button>
                                ))}
                            </div>

                            <div className={styles.predictionCard}>
                                <h2>Your {activeTab} Forecast</h2>
                                <p className={styles.predictionText}>{prediction}</p>
                                <div className={styles.cardActions}>
                                    <button className="btn-primary">Consult an Astrologer</button>
                                    <button className="btn-outline">Share on WhatsApp</button>
                                </div>
                            </div>
                        </div>

                        <aside className={styles.sidebar}>
                            <div className={styles.sideCard}>
                                <h3>{sign.name} Traits</h3>
                                <div className={styles.traitGrid}>
                                    <div className={styles.traitItem}>
                                        <span className={styles.traitLabel}>Element</span>
                                        <span className={styles.traitValue}>{sign.element}</span>
                                    </div>
                                    <div className={styles.traitItem}>
                                        <span className={styles.traitLabel}>Ruling Planet</span>
                                        <span className={styles.traitValue}>{sign.rulingPlanet}</span>
                                    </div>
                                </div>
                                <p className={styles.personality}>{sign.traits}</p>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    );
}

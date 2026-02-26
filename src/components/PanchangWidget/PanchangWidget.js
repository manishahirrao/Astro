'use client';
import { panchangData } from '@/data/panchang';
import PanchangDetail from './PanchangDetail';
import styles from './PanchangWidget.module.css';
import { Sunrise, Sunset, Moon, MoonStar, Clock, Calendar } from 'lucide-react';

export default function PanchangWidget() {
    return (
        <section className={styles.panchangSection}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className="section-title">Today&apos;s Panchang</h2>
                    <p className="section-subtitle">Auspicious timings and planetary positions for the day</p>
                </div>

                <div className={styles.panchangWidget}>
                    <div className={styles.date}>
                        {panchangData.day}, {panchangData.month} {panchangData.date || ''}
                    </div>

                    <div className={styles.detailsGrid}>
                        <PanchangDetail 
                            icon={<Sunrise size={24} />}
                            label="Sunrise"
                            value={panchangData.sunrise}
                        />
                        <PanchangDetail 
                            icon={<Sunset size={24} />}
                            label="Sunset"
                            value={panchangData.sunset}
                        />
                        <PanchangDetail 
                            icon={<Moon size={24} />}
                            label="Moonrise"
                            value={panchangData.moonrise}
                        />
                        <PanchangDetail 
                            icon={<MoonStar size={24} />}
                            label="Moonset"
                            value={panchangData.moonset}
                        />
                        <PanchangDetail 
                            icon={<Calendar size={24} />}
                            label="Tithi"
                            value={`${panchangData.tithi.name} (${panchangData.tithi.paksha})`}
                        />
                        <PanchangDetail 
                            icon={<MoonStar size={24} />}
                            label="Nakshatra"
                            value={panchangData.nakshatra.name}
                        />
                        <PanchangDetail 
                            icon={<Clock size={24} />}
                            label="Auspicious Time"
                            value={panchangData.auspiciousTime}
                            type="auspicious"
                        />
                        <PanchangDetail 
                            icon={<Clock size={24} />}
                            label="Inauspicious Time"
                            value={panchangData.inauspiciousTime}
                            type="inauspicious"
                        />
                    </div>

                    <div className={styles.linkContainer}>
                        <a href="/panchang" className={styles.viewFullLink}>
                            View Full Panchang
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

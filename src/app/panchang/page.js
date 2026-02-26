import { panchangData } from '@/data/panchang';
import styles from './page.module.css';

export default function PanchangPage() {
    const details = [
        { label: 'Tithi', value: panchangData.tithi.name, sub: panchangData.tithi.paksha },
        { label: 'Nakshtra', value: panchangData.nakshatra.name, sub: `Ends at ${panchangData.nakshatra.endTime}` },
        { label: 'Yoga', value: panchangData.yoga.name, sub: `Ends at ${panchangData.yoga.endTime}` },
        { label: 'Karana', value: panchangData.karana.name, sub: `Ends at ${panchangData.karana.endTime}` },
        { label: 'Weekday', value: panchangData.day, sub: '' },
        { label: 'Month', value: panchangData.month, sub: '' },
        { label: 'Vikram Samvat', value: panchangData.vikramSamvat, sub: '' },
        { label: 'Shaka Samvat', value: panchangData.shakaSamvat, sub: '' },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">Daily Panchang</h1>
                    <p className="section-subtitle">Today&apos;s Astrological Calendar for {panchangData.date || 'Global Coordinates'}</p>
                </div>
            </div>

            <div className={styles.main}>
                <div className="container">
                    <div className={styles.infoGrid}>
                        {details.map((item, idx) => (
                            <div key={idx} className={styles.detailCard}>
                                <span className={styles.label}>{item.label}</span>
                                <span className={styles.value}>{item.value}</span>
                                {item.sub && <span className={styles.sub}>{item.sub}</span>}
                            </div>
                        ))}
                    </div>

                    <div className={styles.planetaryBox}>
                        <h2>Planetary Positions</h2>
                        <div className={styles.pGrid}>
                            <div className={styles.pItem}>
                                <strong>Sun:</strong> {panchangData.sun.sign} ({panchangData.sun.degree})
                            </div>
                            <div className={styles.pItem}>
                                <strong>Moon:</strong> {panchangData.moon.sign} ({panchangData.moon.degree})
                            </div>
                        </div>
                    </div>

                    <div className={styles.timingsGrid}>
                        <div className={`${styles.timingCard} ${styles.auspicious}`}>
                            <h3>Auspicious Timings</h3>
                            <div className={styles.timingRow}>
                                <span>Abhijit Muhurat:</span>
                                <strong>{panchangData.auspiciousTime}</strong>
                            </div>
                        </div>
                        <div className={`${styles.timingCard} ${styles.inauspicious}`}>
                            <h3>Inauspicious Timings</h3>
                            <div className={styles.timingRow}>
                                <span>Rahu Kaal:</span>
                                <strong>{panchangData.rahuKaal.start} - {panchangData.rahuKaal.end}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

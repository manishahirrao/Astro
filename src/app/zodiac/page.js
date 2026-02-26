import { zodiacSigns } from '@/data/zodiacSigns';
import Link from 'next/link';
import styles from './page.module.css';

export default function ZodiacHubPage() {
    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">The 12 Zodiac Signs</h1>
                    <p className="section-subtitle">Explore the personality traits, strengths, and weaknesses of each sun sign</p>
                </div>
            </div>

            <div className={styles.main}>
                <div className="container">
                    <div className={styles.grid}>
                        {zodiacSigns.map((sign) => (
                            <Link key={sign.id} href={`/horoscope/${sign.id}`} className={styles.card}>
                                <span className={styles.symbol}>{sign.symbol}</span>
                                <div className={styles.info}>
                                    <h3>{sign.name}</h3>
                                    <span className={styles.dates}>{sign.dateRange}</span>
                                    <p className={styles.trait}>{sign.traits.split(',')[0]} & more...</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

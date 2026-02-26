import KundliForm from '@/components/KundliForm/KundliForm';
import styles from './page.module.css';

export default function KundliPage() {
    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">Free Janam Kundli Online</h1>
                    <p className="section-subtitle">Discover your true potential with our detailed Vedic birth chart analysis</p>
                </div>
            </div>

            <div className={styles.content}>
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.formCol}>
                            <KundliForm />
                        </div>
                        <div className={styles.infoCol}>
                            <h2>What is a Janam Kundli?</h2>
                            <p>
                                A Janam Kundli, also known as a birth chart or natal chart, is a map of the celestial bodies at the exact moment of your birth. In Vedic Astrology, this chart is used to understand the karmic blueprint of an individual.
                            </p>

                            <div className={styles.benefitsCard}>
                                <h3>Key Insights from Your Kundli:</h3>
                                <ul>
                                    <li><strong>Personal Traits:</strong> Understand your core personality and temperament.</li>
                                    <li><strong>Career Path:</strong> Identify fields where you are likely to succeed.</li>
                                    <li><strong>Relationship Compatibility:</strong> Know what you seek in a partner.</li>
                                    <li><strong>Health & Vitality:</strong> Stay aware of potential wellness challenges.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

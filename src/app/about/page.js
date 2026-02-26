'use client';
import styles from './page.module.css';

export default function AboutPage() {
    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">About AstroVerse</h1>
                    <p className="section-subtitle">Bridging Ancient Wisdom with Modern Guidance</p>
                </div>
            </div>

            <div className={styles.main}>
                <div className="container">
                    <div className={styles.content}>
                        <div className={styles.textSection}>
                            <h2>Our Mission</h2>
                            <p>Founded with the vision to provide accurate and accessible spiritual guidance, AstroVerse combines traditional Vedic astrology with modern technology. We believe that everyone deserves to understand their destiny and navigate life with confidence.</p>

                            <h2>Our Expertise</h2>
                            <p>With a panel of expert astrologers, numerologists, and tarot readers, we offer high-quality insights into career, relationships, health, and personal growth.</p>
                        </div>

                        <div className={styles.valuesGrid}>
                            <div className={styles.valueCard}>
                                <h3>Accuracy</h3>
                                <p>Precision-driven calculations based on authentic Vedic scriptures.</p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3>Privacy</h3>
                                <p>Your personal birth details and consultations are 100% secure.</p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3>Guidance</h3>
                                <p>Not just predictions, but practical solutions and remedies.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

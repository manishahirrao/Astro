import MatchingForm from '@/components/MatchingForm/MatchingForm';
import styles from './page.module.css';

export default function MatchingPage() {
    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">Horoscope Matching</h1>
                    <p className="section-subtitle">Check marriage compatibility with Vedic Ashtakoot Gun Milan</p>
                </div>
            </div>

            <div className={styles.content}>
                <div className="container">
                    <MatchingForm />

                    <div className={styles.explanation}>
                        <div className={styles.explCard}>
                            <h3>What is Gun Milan?</h3>
                            <p>
                                Vedic Astrology Uses the Ashtakoot system to evaluate the compatibility of two individuals for marriage. This system considers 8 different aspects (Kootas) of personality and destiny, totaling 36 Gunas.
                            </p>
                        </div>
                        <div className={styles.explCard}>
                            <h3>The 8 Kootas:</h3>
                            <ul className={styles.tagList}>
                                <li>Varna</li>
                                <li>Vashya</li>
                                <li>Tara</li>
                                <li>Yoni</li>
                                <li>Graha Maitri</li>
                                <li>Gana</li>
                                <li>Bhakoot</li>
                                <li>Nadi</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

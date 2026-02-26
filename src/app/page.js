import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ZodiacStrip from '@/components/ZodiacStrip/ZodiacStrip';
import KundliForm from '@/components/KundliForm/KundliForm';
import MatchingForm from '@/components/MatchingForm/MatchingForm';
import PanchangWidget from '@/components/PanchangWidget/PanchangWidget';
import HoroscopeSection from '@/components/HoroscopeSection/HoroscopeSection';
import ServicesGrid from '@/components/ServicesGrid/ServicesGrid';
import AstrologerCards from '@/components/AstrologerCards/AstrologerCards';
import FestivalsSection from '@/components/FestivalsSection/FestivalsSection';
import Button from '@/components/ui/Button';
import { Play } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <ZodiacStrip />

      <section className={styles.heroSection} aria-label="Hero section">
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                Unlock Your <span className={styles.highlight}>Destiny</span> with Ancient Wisdom
              </h1>
              <p className={styles.heroLead}>
                Get accurate predictions, detailed birth charts, and expert guidance from India&apos;s leading Vedic astrologers.
              </p>
              <div className={styles.heroActions}>
                <Button variant="primary" size="lg">
                  Consult Now
                </Button>
                <Button variant="outline" size="lg" icon={<Play size={20} />}>
                  Watch Demo
                </Button>
              </div>
              <div className={styles.trustIndicators}>
                <div className={styles.trustItem}>
                  <span className={styles.trustNumber}>1.2M+</span>
                  <span className={styles.trustLabel}>Daily Users</span>
                </div>
                <div className={styles.trustItem}>
                  <span className={styles.trustNumber}>700K+</span>
                  <span className={styles.trustLabel}>Astrologers</span>
                </div>
                <div className={styles.trustItem}>
                  <span className={styles.trustNumber}>67M+</span>
                  <span className={styles.trustLabel}>App Downloads</span>
                </div>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <KundliForm />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="matching-heading">
        <h2 id="matching-heading" className="sr-only">Kundli Matching</h2>
        <MatchingForm />
      </section>

      <section aria-labelledby="panchang-heading">
        <h2 id="panchang-heading" className="sr-only">Daily Panchang</h2>
        <PanchangWidget />
      </section>

      <section aria-labelledby="horoscope-heading">
        <h2 id="horoscope-heading" className="sr-only">Horoscope</h2>
        <HoroscopeSection />
      </section>

      <section aria-labelledby="services-heading">
        <h2 id="services-heading" className="sr-only">Our Services</h2>
        <ServicesGrid />
      </section>

      <section aria-labelledby="astrologers-heading">
        <h2 id="astrologers-heading" className="sr-only">Our Astrologers</h2>
        <AstrologerCards />
      </section>

      <section aria-labelledby="festivals-heading">
        <h2 id="festivals-heading" className="sr-only">Upcoming Festivals</h2>
        <FestivalsSection />
      </section>
    </>
  );
}

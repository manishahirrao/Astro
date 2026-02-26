import AstrologerCards from '@/components/AstrologerCards';
import styles from './page.module.css';

export const metadata = {
  title: 'Talk to Astrologer | AstroVerse',
  description: 'Connect with expert astrologers for personalized consultations via chat or call',
};

export default function ConsultationPage() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.title}>Talk to Expert Astrologers</h1>
            <p className={styles.subtitle}>
              Get personalized guidance from certified Vedic astrologers. 
              Available 24/7 for chat and call consultations.
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>Expert Astrologers</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>1M+</span>
                <span className={styles.statLabel}>Happy Customers</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>4.8/5</span>
                <span className={styles.statLabel}>Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Astrologers Section */}
      <section className={styles.astrologers}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Our Expert Astrologers</h2>
            <p>Choose from our verified and experienced astrologers</p>
          </div>
          <AstrologerCards />
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <div className="container">
          <h2 className={styles.sectionTitle}>How It Works</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3>Choose an Astrologer</h3>
              <p>Browse through our expert astrologers and select based on specialization and ratings</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3>Select Chat or Call</h3>
              <p>Choose your preferred mode of consultation - instant chat or voice call</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3>Get Guidance</h3>
              <p>Receive personalized insights and solutions for your life questions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whyChoose}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Choose AstroVerse</h2>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <h3>Verified Astrologers</h3>
              <p>All our astrologers are certified and have years of experience</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🔒</div>
              <h3>100% Private & Secure</h3>
              <p>Your conversations are completely confidential and encrypted</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Instant Connect</h3>
              <p>Connect with astrologers instantly, available 24/7</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>💰</div>
              <h3>Affordable Pricing</h3>
              <p>Transparent pricing with no hidden charges</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

'use client';

import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import MapEmbed from './MapEmbed';
import FAQSection from './FAQSection';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <div className="container">
        {/* Two-column layout: Form (2fr) + Info (1fr) */}
        <div className={styles.layout}>
          <ContactForm />
          <ContactInfo />
        </div>

        {/* Map Embed */}
        <MapEmbed />

        {/* FAQ Section */}
        <FAQSection />
      </div>
    </div>
  );
}

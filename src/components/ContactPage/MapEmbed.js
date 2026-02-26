'use client';

import styles from './MapEmbed.module.css';

export default function MapEmbed() {
  // Using a placeholder map embed - in production, this would use Google Maps or similar
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2873034344!2d77.37127631508047!3d28.627025982421896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b7191b1286136c8!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin";

  return (
    <div className={styles.mapContainer}>
      <h2 className={styles.mapTitle}>Find Us Here</h2>
      <div className={styles.mapWrapper}>
        <iframe
          src={mapUrl}
          className={styles.mapIframe}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Office Location Map"
        />
      </div>
    </div>
  );
}

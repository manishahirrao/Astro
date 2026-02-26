'use client';

import { Calendar } from 'lucide-react';
import styles from './FestivalsSection.module.css';

export default function FestivalCard({ festival }) {
  const { name, date, image, description } = festival;

  return (
    <div className={styles.festivalCard}>
      {/* Festival Image with Gradient Overlay */}
      <div className={styles.imageContainer}>
        {image ? (
          <img 
            src={image} 
            alt={name}
            className={styles.festivalImage}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <Calendar size={48} />
          </div>
        )}
        <div className={styles.gradientOverlay}></div>
      </div>

      {/* Festival Content */}
      <div className={styles.festivalContent}>
        <h3 className={styles.festivalName}>{name}</h3>
        
        <div className={styles.festivalDate}>
          <Calendar size={16} aria-hidden="true" />
          <span>{date}</span>
        </div>

        {description && (
          <p className={styles.festivalDescription}>
            {description}
          </p>
        )}

        <a href="#" className={styles.readMoreLink}>
          Read More
        </a>
      </div>
    </div>
  );
}

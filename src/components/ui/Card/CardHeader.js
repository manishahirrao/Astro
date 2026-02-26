'use client';

import styles from './Card.module.css';

export default function CardHeader({ icon, title, subtitle, className = '', ...props }) {
  return (
    <div className={`${styles.cardHeader} ${className}`} {...props}>
      {icon && <div className={styles.headerIcon}>{icon}</div>}
      <div className={styles.headerContent}>
        {title && <h3 className={styles.headerTitle}>{title}</h3>}
        {subtitle && <p className={styles.headerSubtitle}>{subtitle}</p>}
      </div>
    </div>
  );
}

'use client';

import styles from './Card.module.css';

export default function CardBody({ children, className = '', ...props }) {
  return (
    <div className={`${styles.cardBody} ${className}`} {...props}>
      {children}
    </div>
  );
}

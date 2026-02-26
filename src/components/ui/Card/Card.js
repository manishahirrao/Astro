'use client';

import styles from './Card.module.css';

export default function Card({
  variant = 'default',
  accentPosition = 'none',
  accentColor = 'primary',
  hoverable = false,
  children,
  className = '',
  ...props
}) {
  const cardClasses = [
    styles.card,
    styles[variant],
    accentPosition !== 'none' && styles[`accent${accentPosition.charAt(0).toUpperCase() + accentPosition.slice(1)}`],
    accentPosition !== 'none' && styles[`accent${accentColor.charAt(0).toUpperCase() + accentColor.slice(1)}`],
    hoverable && styles.hoverable,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
}

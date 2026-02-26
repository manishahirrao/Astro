/**
 * ScrollAnimateSection Component
 * 
 * A wrapper component that adds scroll-triggered fade-in animations
 * to page sections using Intersection Observer API.
 * 
 * Requirements: 19.2
 */

'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './ScrollAnimateSection.module.css';

export default function ScrollAnimateSection({
  children,
  className = '',
  animation = 'fade-in-up',
  threshold = 0.1,
  triggerOnce = true,
  delay = 0,
  as: Component = 'div',
}) {
  const { ref, isVisible } = useScrollAnimation({
    threshold,
    triggerOnce,
  });

  const animationClass = styles[animation] || styles['fade-in-up'];
  const visibleClass = isVisible ? styles.visible : '';
  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <Component
      ref={ref}
      className={`${styles.scrollAnimate} ${animationClass} ${visibleClass} ${className}`}
      style={delayStyle}
    >
      {children}
    </Component>
  );
}

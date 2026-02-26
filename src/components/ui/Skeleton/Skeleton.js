/**
 * Skeleton Component
 * 
 * Loading placeholder components with shimmer animation
 * for better perceived performance.
 * 
 * Requirements: 19.7
 */

import styles from './Skeleton.module.css';

export function Skeleton({ className = '', width, height, variant = 'text' }) {
  const variantClass = styles[variant] || styles.text;
  const style = {};
  
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div 
      className={`${styles.skeleton} ${variantClass} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <div className={`${styles.skeletonText} ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton 
          key={index} 
          variant="text"
          width={index === lines - 1 ? '80%' : '100%'}
        />
      ))}
    </div>
  );
}

export function SkeletonAvatar({ size = 48, className = '' }) {
  return (
    <Skeleton 
      variant="avatar"
      width={size}
      height={size}
      className={className}
    />
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`${styles.skeletonCard} ${className}`}>
      <Skeleton variant="image" height={200} />
      <div className={styles.skeletonCardContent}>
        <Skeleton variant="text" width="60%" height={24} />
        <SkeletonText lines={2} />
      </div>
    </div>
  );
}

export function SkeletonButton({ width = 120, height = 44, className = '' }) {
  return (
    <Skeleton 
      variant="button"
      width={width}
      height={height}
      className={className}
    />
  );
}

export default Skeleton;

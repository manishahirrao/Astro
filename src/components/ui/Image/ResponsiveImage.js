'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './ResponsiveImage.module.css';

/**
 * ResponsiveImage Component
 * 
 * A wrapper around Next.js Image component with:
 * - Lazy loading support
 * - Responsive image loading
 * - Loading states
 * - Error handling
 * 
 * @param {Object} props
 * @param {string} props.src - Image source URL
 * @param {string} props.alt - Alt text for accessibility
 * @param {number} props.width - Image width
 * @param {number} props.height - Image height
 * @param {string} props.sizes - Responsive sizes attribute
 * @param {boolean} props.priority - Whether to prioritize loading (disable lazy loading)
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onLoad - Callback when image loads
 * @param {Function} props.onError - Callback when image fails to load
 */
export default function ResponsiveImage({
  src,
  alt,
  width,
  height,
  sizes = '100vw',
  priority = false,
  className = '',
  onLoad,
  onError,
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || !imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
      }
    );

    observer.observe(imgRef.current);

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
    if (onLoad) onLoad();
  };

  const handleError = () => {
    setHasError(true);
    if (onError) onError();
  };

  return (
    <div
      ref={imgRef}
      className={`${styles.imageWrapper} ${className}`}
      style={{ aspectRatio: width && height ? `${width} / ${height}` : undefined }}
    >
      {hasError ? (
        <div className={styles.errorPlaceholder}>
          <span>Failed to load image</span>
        </div>
      ) : (
        <>
          {!isLoaded && (
            <div className={styles.loadingPlaceholder}>
              <div className={styles.spinner}></div>
            </div>
          )}
          {(isInView || priority) && (
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={sizes}
              priority={priority}
              onLoad={handleLoad}
              onError={handleError}
              className={`${styles.image} ${isLoaded ? styles.loaded : ''}`}
              {...props}
            />
          )}
        </>
      )}
    </div>
  );
}

/**
 * useScrollAnimation Hook
 * 
 * Implements scroll-triggered animations using Intersection Observer API
 * for performance-optimized fade-in effects on page sections.
 * 
 * Requirements: 19.2
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.threshold - Percentage of element visibility to trigger (0-1)
 * @param {string} options.rootMargin - Margin around root element
 * @param {boolean} options.triggerOnce - Whether to trigger animation only once
 * @returns {Object} - Ref to attach to element and visibility state
 */

'use client';

import { useEffect, useRef, useState } from 'react';

export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
  } = options;

  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // If user prefers reduced motion, show element immediately
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            
            // If triggerOnce is true, stop observing after first trigger
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            // If triggerOnce is false, reset visibility when out of view
            setIsVisible(false);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref: elementRef, isVisible };
}

/**
 * useStaggeredScrollAnimation Hook
 * 
 * Implements staggered scroll-triggered animations for multiple elements
 * with configurable delays between each element.
 * 
 * @param {number} count - Number of elements to animate
 * @param {number} delayIncrement - Delay increment in ms between elements
 * @param {Object} options - Configuration options (same as useScrollAnimation)
 * @returns {Array} - Array of refs and visibility states for each element
 */
export function useStaggeredScrollAnimation(count, delayIncrement = 100, options = {}) {
  const animations = [];
  
  for (let i = 0; i < count; i++) {
    const animation = useScrollAnimation(options);
    animations.push({
      ...animation,
      delay: i * delayIncrement,
    });
  }
  
  return animations;
}

'use client';

import Link from 'next/link';
import { Clock } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './HoroscopeSection.module.css';

// Calculate reading time based on word count (average 200 words per minute)
function calculateReadingTime(text) {
  const wordsPerMinute = 200;
  const wordCount = text.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
}

export default function HoroscopeCard({ 
  zodiacSign, 
  zodiacIcon, 
  dateRange, 
  content,
  signId 
}) {
  const readingTime = calculateReadingTime(content);

  return (
    <div className={styles.horoscopeCard}>
      <div className={styles.zodiacSymbol}>
        {zodiacIcon}
      </div>
      
      <h3 className={styles.zodiacName}>{zodiacSign}</h3>
      
      <div className={styles.dateRange}>{dateRange}</div>
      
      <p className={styles.horoscopeContent}>
        {content}
      </p>
      
      <div className={styles.cardFooter}>
        <div className={styles.readingTime}>
          <Clock size={16} />
          <span>{readingTime}</span>
        </div>
        
        <Link href={`/horoscope/${signId}`}>
          <Button variant="primary" size="sm">
            Read Full Horoscope
          </Button>
        </Link>
      </div>
    </div>
  );
}

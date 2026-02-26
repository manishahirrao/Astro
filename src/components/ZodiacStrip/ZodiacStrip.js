'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { zodiacSigns } from '@/data/zodiacSigns';
import styles from './ZodiacStrip.module.css';

export default function ZodiacStrip() {
    const [selectedSign, setSelectedSign] = useState(null);

    const scrollLeft = () => {
        document.getElementById('zodiac-scroll').scrollBy({ left: -200, behavior: 'smooth' });
    };

    const scrollRight = () => {
        document.getElementById('zodiac-scroll').scrollBy({ left: 200, behavior: 'smooth' });
    };

    return (
        <section className={styles.zodiacSection}>
            <div className="container">
                <div className={styles.zodiacWrapper}>
                    <button 
                        className={`${styles.navButton} ${styles.navLeft} desktop-only`}
                        onClick={scrollLeft}
                        aria-label="Scroll left"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    
                    <div className={styles.zodiacScroll} id="zodiac-scroll">
                        {zodiacSigns.map((sign) => (
                            <Link 
                                key={sign.id} 
                                href={`/horoscope/${sign.id}`} 
                                className={`${styles.signCard} ${selectedSign === sign.id ? styles.selected : ''}`}
                                onClick={() => setSelectedSign(sign.id)}
                            >
                                <div className={styles.signCircle}>
                                    <span className={styles.symbol}>{sign.symbol}</span>
                                </div>
                                <span className={styles.name}>{sign.name}</span>
                            </Link>
                        ))}
                    </div>
                    
                    <button 
                        className={`${styles.navButton} ${styles.navRight} desktop-only`}
                        onClick={scrollRight}
                        aria-label="Scroll right"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}

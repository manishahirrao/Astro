'use client';
import { astrologers } from '@/data/astrologers';
import AstrologerCard from './AstrologerCard';
import styles from './AstrologerCards.module.css';

export default function AstrologerCards() {
    return (
        <section className={styles.astrologerSection} aria-labelledby="astrologers-title">
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.headerTop}>
                        <h2 id="astrologers-title" className="section-title">Consult Online Astrologers</h2>
                        <button className="btn-outline" aria-label="View all astrologers">View All</button>
                    </div>
                    <p className="section-subtitle">Talk to India&apos;s best astrologers for instant solutions</p>
                </div>

                <div className={styles.astrologerGrid}>
                    {astrologers.map((astrologer) => (
                        <AstrologerCard
                            key={astrologer.id}
                            name={astrologer.name}
                            image={astrologer.image}
                            specializations={astrologer.expertise || [astrologer.specialization]}
                            rating={astrologer.rating}
                            experience={parseInt(astrologer.experience)}
                            price={astrologer.rate}
                            isOnline={astrologer.online}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

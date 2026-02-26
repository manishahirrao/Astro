'use client';
import { useState } from 'react';
import { festivals } from '@/data/festivals';
import FestivalCard from './FestivalCard';
import Button from '@/components/ui/Button/Button';
import styles from './FestivalsSection.module.css';

// Add descriptions to festivals
const festivalsWithDetails = festivals.slice(0, 6).map((festival, index) => ({
  ...festival,
  image: null, // Placeholder - can be added later
  description: getFestivalDescription(festival.name)
}));

function getFestivalDescription(name) {
  const descriptions = {
    'Maha Shivaratri': 'The great night of Lord Shiva, celebrated with fasting, prayers, and night-long vigils at temples across India.',
    'Holi': 'The festival of colors celebrating the victory of good over evil, marked by vibrant color play and joyous celebrations.',
    'Holika Dahan': 'The bonfire ritual on the eve of Holi, symbolizing the burning of evil and the triumph of devotion.',
    'Ugadi / Gudi Padwa': 'The Hindu New Year celebrated with traditional rituals, special dishes, and new beginnings.',
    'Ram Navami': 'Celebrating the birth of Lord Rama, observed with prayers, bhajans, and readings from the Ramayana.',
    'Baisakhi': 'The harvest festival marking the Sikh New Year, celebrated with traditional dances and community gatherings.'
  };
  return descriptions[name] || 'A significant festival celebrated with devotion and traditional customs across India.';
}

export default function FestivalsSection() {
    const [showAll, setShowAll] = useState(false);
    const displayedFestivals = showAll ? festivalsWithDetails : festivalsWithDetails.slice(0, 3);

    return (
        <section className={styles.section} aria-labelledby="festivals-title">
            <div className="container">
                <div className={styles.header}>
                    <h2 id="festivals-title" className="section-title">Festivals & Holidays 2026</h2>
                    <p className="section-subtitle">Plan your spiritual year with our comprehensive lunar calendar</p>
                </div>

                <div className={styles.festivalsGrid}>
                    {displayedFestivals.map((festival, idx) => (
                        <FestivalCard key={idx} festival={festival} />
                    ))}
                </div>

                <div className={styles.viewAllContainer}>
                    <Button 
                        variant="outline" 
                        size="lg"
                        onClick={() => setShowAll(!showAll)}
                        aria-expanded={showAll}
                        aria-label={showAll ? 'Show fewer festivals' : 'View all festivals'}
                    >
                        {showAll ? 'Show Less' : 'View All Festivals'}
                    </Button>
                </div>
            </div>
        </section>
    );
}

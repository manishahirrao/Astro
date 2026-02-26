'use client';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import PartnerSection from './PartnerSection';
import CompatibilityResult from './CompatibilityResult';
import Button from '../ui/Button/Button';
import styles from './MatchingForm.module.css';

export default function MatchingForm() {
    const [partner1, setPartner1] = useState({
        name: '',
        gender: 'male',
        date: '',
        time: '',
        place: ''
    });

    const [partner2, setPartner2] = useState({
        name: '',
        gender: 'female',
        date: '',
        time: '',
        place: ''
    });

    const [showResults, setShowResults] = useState(false);
    const [isCalculating, setIsCalculating] = useState(false);

    // Mock compatibility data
    const mockResults = {
        score: 28,
        breakdown: [
            { category: 'Mental', score: 6, max: 7 },
            { category: 'Physical', score: 8, max: 8 },
            { category: 'Emotional', score: 7, max: 10 },
            { category: 'Spiritual', score: 7, max: 11 }
        ]
    };

    const handleCalculate = (e) => {
        e.preventDefault();
        setIsCalculating(true);
        
        // Simulate API call
        setTimeout(() => {
            setIsCalculating(false);
            setShowResults(true);
        }, 1500);
    };

    const handleSave = () => {
        console.log('Saving results...');
        // Implement save functionality
    };

    const handleShare = () => {
        console.log('Sharing results...');
        // Implement share functionality
    };

    return (
        <section className={styles.matchingSection}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2>Horoscope Matching</h2>
                    <p>Check compatibility using Vedic Ashtakoot Gun Milan</p>
                </div>

                <div className={styles.matchingForm}>
                    <form onSubmit={handleCalculate}>
                        {/* Partners Grid */}
                        <div className={styles.partnersGrid}>
                            <PartnerSection
                                title="Partner 1"
                                partnerData={partner1}
                                onChange={setPartner1}
                            />

                            {/* Visual Separator */}
                            <div className={styles.separator}>
                                <div className={styles.separatorIcon}>
                                    <Heart size={32} fill="#FF6B35" color="#FF6B35" />
                                </div>
                            </div>

                            <PartnerSection
                                title="Partner 2"
                                partnerData={partner2}
                                onChange={setPartner2}
                            />
                        </div>

                        {/* Calculate Button */}
                        <div className={styles.calculateButton}>
                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                fullWidth
                                loading={isCalculating}
                            >
                                Calculate Compatibility
                            </Button>
                        </div>

                        {/* Compatibility Results */}
                        {showResults && (
                            <CompatibilityResult
                                score={mockResults.score}
                                breakdown={mockResults.breakdown}
                                onSave={handleSave}
                                onShare={handleShare}
                            />
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}

'use client';
import { Save, Share2 } from 'lucide-react';
import Button from '../ui/Button/Button';
import styles from './MatchingForm.module.css';

export default function CompatibilityResult({ score, breakdown, onSave, onShare }) {
    // Calculate percentage for circular progress
    const percentage = (score / 36) * 100; // Ashtakoot has max 36 points
    const circumference = 2 * Math.PI * 65; // radius = 65
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const getColorClass = (value, max) => {
        const percent = (value / max) * 100;
        if (percent >= 70) return styles.high;
        if (percent >= 40) return styles.medium;
        return styles.low;
    };

    return (
        <div className={styles.compatibilityResult}>
            <h3 className={styles.resultTitle}>Compatibility Score</h3>
            
            {/* Circular Progress Indicator */}
            <div className={styles.scoreCircle}>
                <svg 
                    width="150" 
                    height="150" 
                    viewBox="0 0 150 150"
                    role="img"
                    aria-label={`Compatibility score: ${score} out of 36 points`}
                >
                    {/* Background circle */}
                    <circle
                        cx="75"
                        cy="75"
                        r="65"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="10"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="75"
                        cy="75"
                        r="65"
                        fill="none"
                        stroke="#FF6B35"
                        strokeWidth="10"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        transform="rotate(-90 75 75)"
                        style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                    />
                </svg>
                <div className={styles.scoreText} aria-hidden="true">
                    <span className={styles.scoreValue}>{score}</span>
                    <span className={styles.scoreMax}>/36</span>
                </div>
            </div>

            {/* Compatibility Breakdown */}
            <div className={styles.breakdown}>
                {breakdown.map((item, index) => (
                    <div key={index} className={styles.breakdownItem}>
                        <div className={styles.breakdownLabel}>{item.category}</div>
                        <div className={styles.breakdownBar}>
                            <div
                                className={`${styles.breakdownFill} ${getColorClass(item.score, item.max)}`}
                                style={{ width: `${(item.score / item.max) * 100}%` }}
                            />
                        </div>
                        <div className={styles.breakdownScore}>
                            {item.score}/{item.max}
                        </div>
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className={styles.resultActions}>
                <Button
                    variant="outline"
                    icon={<Save size={20} />}
                    onClick={onSave}
                >
                    Save Results
                </Button>
                <Button
                    variant="primary"
                    icon={<Share2 size={20} />}
                    onClick={onShare}
                >
                    Share
                </Button>
            </div>
        </div>
    );
}

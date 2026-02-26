'use client';
import { useState } from 'react';
import styles from './page.module.css';

export default function NumerologyPage() {
    const [dob, setDob] = useState('');
    const [result, setResult] = useState(null);

    const calculate = (e) => {
        e.preventDefault();
        if (!dob) return;
        const digits = dob.replace(/-/g, '').split('').map(Number);
        let sum = digits.reduce((a, b) => a + b, 0);
        while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
            sum = sum.toString().split('').reduce((a, b) => Number(a) + Number(b), 0);
        }
        setResult(sum);
    };

    const descriptions = {
        1: 'The Independent Leader: Ambitious, creative, and courageous.',
        2: 'The Harmonizer: Cooperative, sensitive, and intuitive.',
        3: 'The Creative Communicator: Expressive, social, and optimistic.',
        4: 'The Practical Builder: Hardworking, loyal, and disciplined.',
        5: 'The Freedom Seeker: Adaptable, adventurous, and curious.',
        6: 'The Responsible Provider: Caring, domestic, and harmonious.',
        7: 'The Introspective Seeker: Wise, mysterious, and analytical.',
        8: 'The Achievement Master: Powerful, efficient, and successful.',
        9: 'The Compassionate Humanitarian: Generous, artistic, and wise.',
        11: 'The Master Illuminator: Highly intuitive and visionary.',
        22: 'The Master Builder: Capable of manifesting large-scale visions.',
        33: 'The Master Teacher: Focused on world healing and service.'
    };

    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">Numerology Calculator</h1>
                    <p className="section-subtitle">Find your Life Path Number and what it reveals about your destiny</p>
                </div>
            </div>

            <div className={styles.main}>
                <div className="container">
                    <div className={styles.layout}>
                        <div className={styles.calculatorCard}>
                            <form onSubmit={calculate} className={styles.form}>
                                <div className={styles.inputGroup}>
                                    <label>Enter Date of Birth</label>
                                    <input
                                        type="date"
                                        required
                                        value={dob}
                                        onChange={(e) => setDob(e.target.value)}
                                    />
                                </div>
                                <button type="submit" className="btn-primary">Calculate Life Path</button>
                            </form>

                            {result && (
                                <div className={styles.result}>
                                    <span className={styles.resLabel}>Your Life Path Number</span>
                                    <span className={styles.resValue}>{result}</span>
                                    <p className={styles.resDesc}>{descriptions[result]}</p>
                                </div>
                            )}
                        </div>

                        <div className={styles.info}>
                            <h2>What is a Life Path Number?</h2>
                            <p>Your Life Path Number is the most important number in your numerology chart. It represents your core identity and the path you will take in life. It reveals your innate talents, challenges, and purpose.</p>
                            <div className={styles.divider}></div>
                            <h3>Master Numbers</h3>
                            <p>Numbers 11, 22, and 33 are known as &quot;Master Numbers&quot; and are not reduced. They carry higher spiritual significance and potency.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

'use client';
import styles from './PanchangWidget.module.css';

export default function PanchangDetail({ icon, label, value, type = 'neutral' }) {
    return (
        <div className={styles.detail}>
            <div className={styles.detailIcon}>
                {icon}
            </div>
            <div className={styles.detailContent}>
                <span className={styles.detailLabel}>{label}</span>
                <span className={`${styles.detailValue} ${type !== 'neutral' ? styles[type] : ''}`}>
                    {value}
                </span>
            </div>
        </div>
    );
}

'use client';

import styles from './HoroscopeSection.module.css';

const tabs = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly' }
];

export default function HoroscopeTabs({ activeTab, onTabChange }) {
  return (
    <div className={styles.horoscopeTabs} role="tablist" aria-label="Horoscope time periods">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
          onClick={() => onTabChange(tab.id)}
          aria-selected={activeTab === tab.id}
          role="tab"
          aria-controls={`horoscope-${tab.id}`}
          id={`tab-${tab.id}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

'use client';
import ContactPage from '@/components/ContactPage';
import styles from './page.module.css';

export default function Contact() {
    return (
        <>
            <section className={styles.hero}>
                <div className="container">
                    <h1 className="section-title">Contact Us</h1>
                    <p className="section-subtitle">We&apos;re here to help you on your spiritual journey</p>
                </div>
            </section>

            <ContactPage />
        </>
    );
}

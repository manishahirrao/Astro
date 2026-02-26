import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import Card from '@/components/ui/Card';
import styles from './ServicesGrid.module.css';

export default function ServicesGrid() {
    return (
        <section className={styles.servicesSection} aria-labelledby="services-title">
            <div className="container">
                <div className={styles.header}>
                    <h2 id="services-title" className="section-title">Free Astrology Services</h2>
                    <p className="section-subtitle">Comprehensive tools for your spiritual and astrological needs</p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <Link key={index} href={service.href} className={styles.serviceCardLink}>
                            <Card hoverable className={styles.serviceCard}>
                                <div className={styles.iconWrapper}>
                                    <div className={styles.icon} aria-hidden="true">{service.icon}</div>
                                </div>
                                <h3 className={styles.serviceTitle}>{service.name}</h3>
                                <p className={styles.serviceDescription}>{service.description}</p>
                                <div className={styles.learnMore}>
                                    <span>Learn More</span>
                                    <ArrowRight size={16} aria-hidden="true" />
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

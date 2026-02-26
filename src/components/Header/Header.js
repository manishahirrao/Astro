'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, Globe, Search, Menu, X } from 'lucide-react';
import { navigation } from '@/data/navigation';
import Button from '@/components/ui/Button';
import styles from './Header.module.css';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            {/* Top Bar */}
            <div className={styles.topBar}>
                <div className="container">
                    <div className={styles.topBarContent}>
                        <div className={styles.topLeft}>
                            <a href="tel:+911234567890" className={styles.topLink}>
                                <Phone size={16} />
                                <span>+91 123 456 7890</span>
                            </a>
                            <a href="mailto:info@astroverse.com" className={styles.topLink}>
                                <Mail size={16} />
                                <span>info@astroverse.com</span>
                            </a>
                        </div>
                        <div className={styles.topRight}>
                            <button className={styles.langSelector}>
                                <Globe size={16} />
                                <span>English</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className={styles.mainNav}>
                <div className="container">
                    <div className={styles.mainNavContent}>
                        <Link href="/" className={styles.logo}>
                            <Image 
                                src="/logo.jpg" 
                                alt="AstroVerse Logo" 
                                width={48} 
                                height={48}
                                className={styles.logoImage}
                            />
                            <div className={styles.logoText}>
                                <span className={styles.logoAstro}>Astro</span>
                                <span className={styles.logoVerse}>Verse</span>
                            </div>
                        </Link>

                        <div className={`${styles.navLinks} desktop-only`}>
                            {navigation.map((item) => (
                                <div key={item.id} className={styles.navItem}>
                                    <Link href={item.href || '#'} className={styles.navLabel}>
                                        {item.label}
                                        {item.dropdown && <span className={styles.arrow}>▾</span>}
                                    </Link>

                                    {item.dropdown && (
                                        <div className={styles.megaMenu}>
                                            <div className={styles.megaGrid}>
                                                {item.dropdown.map((sub, idx) => (
                                                    <div key={idx} className={styles.megaCol}>
                                                        <h4>{sub.title}</h4>
                                                        <ul>
                                                            {sub.links.map((link, lIdx) => (
                                                                <li key={lIdx}>
                                                                    <Link href={link.href}>{link.label}</Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className={styles.actions}>
                            <button className={styles.searchBtn} aria-label="Search">
                                <Search size={20} />
                            </button>
                            <Link href="/consultation" className="desktop-only">
                                <Button variant="primary" size="md">
                                    Talk to Astrologer
                                </Button>
                            </Link>
                            <button
                                className={`${styles.hamburger} mobile-only`}
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Toggle Menu"
                            >
                                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <div className={`${styles.mobileSidebar} ${mobileMenuOpen ? styles.active : ''}`}>
                <div className={styles.sidebarHeader}>
                    <h3>Menu</h3>
                    <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                        <X size={24} />
                    </button>
                </div>
                <div className={styles.sidebarContent}>
                    {navigation.map((item) => (
                        <div key={item.id} className={styles.mobileNavItem}>
                            <Link href={item.href || '#'} onClick={() => setMobileMenuOpen(false)}>
                                {item.label}
                            </Link>
                        </div>
                    ))}
                    <div className={styles.mobileCTA}>
                        <Link href="/consultation" onClick={() => setMobileMenuOpen(false)}>
                            <Button variant="primary" size="md" fullWidth>
                                Talk to Astrologer
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            {mobileMenuOpen && <div className={styles.overlay} onClick={() => setMobileMenuOpen(false)}></div>}
        </header>
    );
}

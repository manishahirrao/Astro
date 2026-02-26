'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.col}>
                        <div className={styles.brandWrapper}>
                            <Image 
                                src="/logo.jpg" 
                                alt="AstroVerse Logo" 
                                width={56} 
                                height={56}
                                className={styles.logoImage}
                            />
                            <div className={styles.brand}>
                                <span className={styles.logoAstro}>Astro</span>
                                <span className={styles.logoVerse}>Verse</span>
                            </div>
                        </div>
                        <p className={styles.tagline}>
                            Your trusted guide to Vedic wisdom
                        </p>
                        <p className={styles.description}>
                            India&apos;s leading astrology portal providing accurate predictions based on Vedic Astrology, Numerology, and Tarot.
                        </p>
                        <div className={styles.socials}>
                            <a href="#" aria-label="Facebook" className={styles.socialIcon}>
                                <Facebook size={20} />
                            </a>
                            <a href="#" aria-label="Twitter" className={styles.socialIcon}>
                                <Twitter size={20} />
                            </a>
                            <a href="#" aria-label="YouTube" className={styles.socialIcon}>
                                <Youtube size={20} />
                            </a>
                            <a href="#" aria-label="Instagram" className={styles.socialIcon}>
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>Services</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/kundli">Free Kundli</Link></li>
                            <li><Link href="/matching">Kundli Matching</Link></li>
                            <li><Link href="/horoscope">Daily Horoscope</Link></li>
                            <li><Link href="/panchang">Panchang</Link></li>
                            <li><Link href="/zodiac">Zodiac Signs</Link></li>
                            <li><Link href="/numerology">Numerology</Link></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>Company</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                            <li><Link href="#">Careers</Link></li>
                            <li><Link href="#">Blog</Link></li>
                            <li><Link href="#">Astrologer Login</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>Contact</h4>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <Phone size={18} />
                                <span>+91 123 456 7890</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Mail size={18} />
                                <span>info@astroverse.com</span>
                            </div>
                            <div className={styles.contactItem}>
                                <MapPin size={18} />
                                <span>Mumbai, India</span>
                            </div>
                        </div>
                        <div className={styles.newsletter}>
                            <p className={styles.newsletterText}>Subscribe to our newsletter</p>
                            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                                <input type="email" placeholder="Your email" className={styles.emailInput} />
                                <Button variant="primary" size="sm" type="submit">
                                    Subscribe
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottom}>
                    <div className={styles.bottomContent}>
                        <p className={styles.copyright}>
                            © {currentYear} AstroVerse. All rights reserved.
                        </p>
                        <div className={styles.bottomLinks}>
                            <Link href="#">Privacy Policy</Link>
                            <Link href="#">Terms of Service</Link>
                            <Link href="#">Cookie Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

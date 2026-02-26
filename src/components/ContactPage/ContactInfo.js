'use client';

import Card from '../ui/Card/Card';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import styles from './ContactInfo.module.css';

export default function ContactInfo() {
  const contactDetails = [
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      details: ['+91 99999 00000', '+91 88888 00000'],
      subtitle: 'Available 24/7'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      details: ['support@astroverse.com', 'consult@astroverse.com'],
      subtitle: 'We reply within 24 hours'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Address',
      details: [
        'AstroVerse Digital Media PVT LTD',
        '123, Cosmic Business Park, Sector 62',
        'Noida, Uttar Pradesh - 201301'
      ],
      subtitle: 'Visit us during business hours'
    }
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, url: '#', label: 'Facebook' },
    { icon: <Twitter size={20} />, url: '#', label: 'Twitter' },
    { icon: <Instagram size={20} />, url: '#', label: 'Instagram' },
    { icon: <Linkedin size={20} />, url: '#', label: 'LinkedIn' }
  ];

  return (
    <div className={styles.contactInfo}>
      {/* Contact Details Cards */}
      {contactDetails.map((item, index) => (
        <Card key={index} className={styles.infoCard}>
          <div className={styles.iconWrapper}>
            {item.icon}
          </div>
          <h3 className={styles.infoTitle}>{item.title}</h3>
          <div className={styles.infoDetails}>
            {item.details.map((detail, idx) => (
              <p key={idx} className={styles.detail}>{detail}</p>
            ))}
          </div>
          {item.subtitle && (
            <p className={styles.subtitle}>{item.subtitle}</p>
          )}
        </Card>
      ))}

      {/* Business Hours Card */}
      <Card className={styles.infoCard}>
        <div className={styles.iconWrapper}>
          <Clock size={24} />
        </div>
        <h3 className={styles.infoTitle}>Business Hours</h3>
        <div className={styles.hoursGrid}>
          {businessHours.map((item, index) => (
            <div key={index} className={styles.hoursRow}>
              <span className={styles.day}>{item.day}</span>
              <span className={styles.hours}>{item.hours}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Social Media Card */}
      <Card className={styles.infoCard}>
        <h3 className={styles.infoTitle}>Connect With Us</h3>
        <p className={styles.socialDescription}>
          Follow us on social media for updates and insights
        </p>
        <div className={styles.socialLinks}>
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              className={styles.socialLink}
              aria-label={social.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}

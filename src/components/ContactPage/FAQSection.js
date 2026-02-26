'use client';

import { useState } from 'react';
import Card from '../ui/Card/Card';
import { ChevronDown } from 'lucide-react';
import styles from './FAQSection.module.css';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How can I book a consultation with an astrologer?',
      answer: 'You can book a consultation by visiting our astrologers page, selecting your preferred astrologer, and clicking on either "Chat Now" or "Call Now". You can also contact us through this form and we\'ll help you schedule an appointment.'
    },
    {
      question: 'What services do you offer?',
      answer: 'We offer a wide range of astrological services including Kundli generation, horoscope readings, compatibility matching, numerology, panchang, and personalized consultations with experienced astrologers.'
    },
    {
      question: 'How long does it take to get a response?',
      answer: 'We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call our hotline which is available 24/7.'
    },
    {
      question: 'Are consultations confidential?',
      answer: 'Yes, all consultations and personal information shared with our astrologers are completely confidential. We take your privacy very seriously and follow strict data protection protocols.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, UPI, net banking, and popular digital wallets. All transactions are secure and encrypted.'
    },
    {
      question: 'Can I get a refund if I\'m not satisfied?',
      answer: 'Yes, we have a satisfaction guarantee policy. If you\'re not satisfied with your consultation, please contact us within 48 hours and we\'ll work to resolve the issue or provide a refund.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.faqSection}>
      <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
      <p className={styles.faqDescription}>
        Find answers to common questions about our services
      </p>
      
      <div className={styles.faqList}>
        {faqs.map((faq, index) => (
          <Card
            key={index}
            className={styles.faqCard}
            hoverable
          >
            <button
              className={styles.faqButton}
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <span className={styles.faqQuestion}>{faq.question}</span>
              <ChevronDown
                size={20}
                className={`${styles.faqIcon} ${openIndex === index ? styles.faqIconOpen : ''}`}
              />
            </button>
            
            <div
              className={`${styles.faqAnswer} ${openIndex === index ? styles.faqAnswerOpen : ''}`}
            >
              <p>{faq.answer}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

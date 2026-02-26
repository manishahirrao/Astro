'use client';

import { Star, Briefcase, MessageCircle, Phone } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './AstrologerCards.module.css';

export default function AstrologerCard({
  name,
  image,
  specializations = [],
  rating,
  experience,
  price,
  isOnline = false
}) {
  return (
    <div className={styles.astrologerCard}>
      {/* Online Status Indicator */}
      {isOnline && <span className={styles.onlineIndicator} aria-label="Online"></span>}

      {/* Profile Image */}
      <div className={styles.profileImageWrapper}>
        {image ? (
          <img 
            src={image} 
            alt={`${name}, professional astrologer`} 
            className={styles.profileImage}
          />
        ) : (
          <div 
            className={styles.profileImagePlaceholder}
            role="img"
            aria-label={`${name}'s profile initials`}
          >
            {name.split(' ').map(n => n[0]).join('')}
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className={styles.name}>{name}</h3>

      {/* Specialization Tags */}
      {specializations.length > 0 && (
        <div className={styles.specializations}>
          {specializations.slice(0, 3).map((spec, index) => (
            <span key={index} className={styles.tag}>
              {spec}
            </span>
          ))}
        </div>
      )}

      {/* Rating */}
      <div className={styles.rating}>
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={styles.star}
            fill={index < Math.floor(rating) ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        ))}
        <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
      </div>

      {/* Experience */}
      <div className={styles.experience}>
        <Briefcase className={styles.experienceIcon} aria-hidden="true" />
        <span>{experience} years experience</span>
      </div>

      {/* Price */}
      <div className={styles.price}>
        ₹{price}/min
      </div>

      {/* CTA Buttons */}
      <div className={styles.actions}>
        <Button
          variant="outline"
          size="sm"
          icon={<MessageCircle size={16} />}
          fullWidth
        >
          Chat Now
        </Button>
        <Button
          variant="primary"
          size="sm"
          icon={<Phone size={16} />}
          fullWidth
        >
          Call Now
        </Button>
      </div>
    </div>
  );
}

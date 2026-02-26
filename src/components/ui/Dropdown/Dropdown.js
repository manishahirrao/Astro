/**
 * Dropdown Component
 * 
 * Accessible dropdown menu with slide-down animation.
 * 
 * Requirements: 19.5
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Dropdown.module.css';

export default function Dropdown({
  trigger,
  children,
  align = 'left',
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const alignClass = styles[`align-${align}`] || styles['align-left'];

  return (
    <div className={`${styles.dropdown} ${className}`} ref={dropdownRef}>
      <button
        className={styles.dropdownTrigger}
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {trigger}
        <ChevronDown 
          size={16} 
          className={`${styles.chevron} ${isOpen ? styles.open : ''}`}
        />
      </button>

      <div 
        className={`${styles.dropdownMenu} ${alignClass} ${isOpen ? styles.active : ''}`}
        role="menu"
      >
        {children}
      </div>
    </div>
  );
}

export function DropdownItem({ children, onClick, className = '' }) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      className={`${styles.dropdownItem} ${className}`}
      onClick={handleClick}
      role="menuitem"
    >
      {children}
    </button>
  );
}

export function DropdownDivider() {
  return <div className={styles.dropdownDivider} role="separator" />;
}

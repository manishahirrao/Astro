'use client';

import { useId } from 'react';
import styles from './Form.module.css';

export default function FormField({
  label,
  required = false,
  error,
  helpText,
  children,
  className = '',
  ...props
}) {
  const id = useId();

  return (
    <div className={`${styles.formField} ${className}`} {...props}>
      {label && (
        <label htmlFor={id} className={`${styles.label} ${required ? styles.required : ''}`}>
          {label}
          {required && <span className={styles.requiredIndicator}> *</span>}
        </label>
      )}
      <div className={styles.inputWrapper}>
        {typeof children === 'function' ? children(id) : children}
      </div>
      {helpText && !error && (
        <p className={styles.helpText}>{helpText}</p>
      )}
      {error && (
        <p className={styles.errorMessage} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

'use client';

import { forwardRef } from 'react';
import styles from './Form.module.css';

const Textarea = forwardRef(function Textarea({
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  rows = 4,
  className = '',
  id,
  ...props
}, ref) {
  const textareaClasses = [
    styles.textarea,
    error && styles.inputError,
    disabled && styles.inputDisabled,
    className
  ].filter(Boolean).join(' ');

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value, e);
    }
  };

  return (
    <textarea
      ref={ref}
      id={id}
      className={textareaClasses}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      rows={rows}
      aria-invalid={error ? 'true' : 'false'}
      {...props}
    />
  );
});

export default Textarea;

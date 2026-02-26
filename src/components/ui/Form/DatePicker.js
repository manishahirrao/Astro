'use client';

import { forwardRef } from 'react';
import styles from './Form.module.css';

const DatePicker = forwardRef(function DatePicker({
  value,
  onChange,
  disabled = false,
  error = false,
  min,
  max,
  className = '',
  id,
  ...props
}, ref) {
  const inputClasses = [
    styles.input,
    styles.datePicker,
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
    <input
      ref={ref}
      id={id}
      type="date"
      className={inputClasses}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      min={min}
      max={max}
      aria-invalid={error ? 'true' : 'false'}
      {...props}
    />
  );
});

export default DatePicker;

'use client';

import { forwardRef } from 'react';
import styles from './Form.module.css';

const Select = forwardRef(function Select({
  options = [],
  value,
  onChange,
  disabled = false,
  error = false,
  placeholder = 'Select an option',
  className = '',
  id,
  ...props
}, ref) {
  const selectClasses = [
    styles.select,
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
    <div className={styles.selectWrapper}>
      <select
        ref={ref}
        id={id}
        className={selectClasses}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => {
          const optionValue = typeof option === 'string' ? option : option.value;
          const optionLabel = typeof option === 'string' ? option : option.label;
          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
      <div className={styles.selectArrow} aria-hidden="true">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
});

export default Select;

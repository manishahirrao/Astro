'use client';

import { useState } from 'react';
import FormField from '../ui/Form/FormField';
import Input from '../ui/Form/Input';
import Select from '../ui/Form/Select';
import DatePicker from '../ui/Form/DatePicker';
import TimePicker from '../ui/Form/TimePicker';
import Button from '../ui/Button/Button';
import StepIndicator from './StepIndicator';
import ProgressBar from './ProgressBar';
import styles from './KundliForm.module.css';

export default function KundliForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    date: '',
    time: '',
    city: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const totalSteps = 3;

  // Calculate progress percentage
  const calculateProgress = () => {
    const fields = ['name', 'gender', 'date', 'time', 'city'];
    const filledFields = fields.filter(field => formData[field]).length;
    return (filledFields / fields.length) * 100;
  };

  // Validation rules
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'gender':
        if (!value) return 'Gender is required';
        return '';
      case 'date':
        if (!value) return 'Date of birth is required';
        const selectedDate = new Date(value);
        const today = new Date();
        if (selectedDate > today) return 'Date cannot be in the future';
        return '';
      case 'time':
        if (!value) return 'Time of birth is required';
        return '';
      case 'city':
        if (!value.trim()) return 'City is required';
        if (value.trim().length < 2) return 'City must be at least 2 characters';
        return '';
      default:
        return '';
    }
  };

  // Handle field change with real-time validation
  const handleFieldChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation with 300ms debounce
    if (touched[name]) {
      setTimeout(() => {
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
      }, 300);
    }
  };

  // Handle field blur
  const handleFieldBlur = (name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // Validate current step
  const validateStep = (step) => {
    const stepFields = {
      1: ['name', 'gender'],
      2: ['date', 'time'],
      3: ['city']
    };

    const fields = stepFields[step];
    const stepErrors = {};
    let isValid = true;

    fields.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        stepErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(prev => ({ ...prev, ...stepErrors }));
    setTouched(prev => {
      const newTouched = { ...prev };
      fields.forEach(field => { newTouched[field] = true; });
      return newTouched;
    });

    return isValid;
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  // Handle previous step
  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form submitted:', formData);
      // Handle success (e.g., redirect to results page)
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ];

  return (
    <div className={styles.kundliForm}>
      <div className={styles.formHeader}>
        <h2>Free Janam Kundli</h2>
        <p>Generate your detailed birth chart instantly</p>
      </div>

      <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
      <ProgressBar progress={calculateProgress()} />

      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Details */}
        {currentStep === 1 && (
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Step 1: Personal Details</h3>
            
            <FormField
              label="Name"
              required
              error={touched.name && errors.name}
              helpText="Enter your full name as per birth certificate"
            >
              {(id) => (
                <Input
                  id={id}
                  type="text"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={(value) => handleFieldChange('name', value)}
                  onBlur={() => handleFieldBlur('name')}
                  error={touched.name && !!errors.name}
                />
              )}
            </FormField>

            <FormField
              label="Gender"
              required
              error={touched.gender && errors.gender}
            >
              {(id) => (
                <Select
                  id={id}
                  options={genderOptions}
                  value={formData.gender}
                  onChange={(value) => handleFieldChange('gender', value)}
                  onBlur={() => handleFieldBlur('gender')}
                  error={touched.gender && !!errors.gender}
                  placeholder="Select gender"
                />
              )}
            </FormField>
          </div>
        )}

        {/* Step 2: Birth Details */}
        {currentStep === 2 && (
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Step 2: Birth Details</h3>
            
            <FormField
              label="Date of Birth"
              required
              error={touched.date && errors.date}
              helpText="Select your date of birth"
            >
              {(id) => (
                <DatePicker
                  id={id}
                  value={formData.date}
                  onChange={(value) => handleFieldChange('date', value)}
                  onBlur={() => handleFieldBlur('date')}
                  error={touched.date && !!errors.date}
                  max={new Date().toISOString().split('T')[0]}
                />
              )}
            </FormField>

            <FormField
              label="Time of Birth"
              required
              error={touched.time && errors.time}
              helpText="Enter your exact time of birth"
            >
              {(id) => (
                <TimePicker
                  id={id}
                  value={formData.time}
                  onChange={(value) => handleFieldChange('time', value)}
                  onBlur={() => handleFieldBlur('time')}
                  error={touched.time && !!errors.time}
                />
              )}
            </FormField>
          </div>
        )}

        {/* Step 3: Location */}
        {currentStep === 3 && (
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Step 3: Location</h3>
            
            <FormField
              label="City"
              required
              error={touched.city && errors.city}
              helpText="Enter your place of birth (city/town)"
            >
              {(id) => (
                <Input
                  id={id}
                  type="text"
                  placeholder="Enter city/town"
                  value={formData.city}
                  onChange={(value) => handleFieldChange('city', value)}
                  onBlur={() => handleFieldBlur('city')}
                  error={touched.city && !!errors.city}
                />
              )}
            </FormField>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className={styles.formActions}>
          {currentStep > 1 && (
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={isSubmitting}
            >
              Previous
            </Button>
          )}
          
          {currentStep < totalSteps ? (
            <Button
              type="button"
              variant="primary"
              onClick={handleNext}
            >
              Next
            </Button>
          ) : (
            <Button
              type="submit"
              variant="primary"
              loading={isSubmitting}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Generating...' : 'Generate Kundli'}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

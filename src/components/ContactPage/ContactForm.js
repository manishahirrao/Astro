'use client';

import { useState } from 'react';
import FormField from '../ui/Form/FormField';
import Input from '../ui/Form/Input';
import Textarea from '../ui/Form/Textarea';
import Button from '../ui/Button/Button';
import Card from '../ui/Card/Card';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});

  // Real-time validation
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
      case 'email':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email' : '';
      case 'phone':
        return value && !/^\+?[\d\s-()]+$/.test(value) ? 'Please enter a valid phone number' : '';
      case 'subject':
        return value.trim().length < 3 ? 'Subject must be at least 3 characters' : '';
      case 'message':
        return value.trim().length < 10 ? 'Message must be at least 10 characters' : '';
      default:
        return '';
    }
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validate on change if field has been touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setLoading(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setErrors({});
      setTouched({});
      alert('Message sent successfully!');
    }, 2000);
  };

  return (
    <Card className={styles.formCard}>
      <h2 className={styles.formTitle}>Send us a Message</h2>
      <p className={styles.formDescription}>
        Fill out the form below and we&apos;ll get back to you as soon as possible.
      </p>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <FormField
          label="Full Name"
          required
          error={touched.name && errors.name}
        >
          {(id) => (
            <Input
              id={id}
              type="text"
              placeholder="rupesh"
              value={formData.name}
              onChange={(value) => handleChange('name', value)}
              onBlur={() => handleBlur('name')}
              error={touched.name && !!errors.name}
            />
          )}
        </FormField>

        <div className={styles.row}>
          <FormField
            label="Email"
            required
            error={touched.email && errors.email}
          >
            {(id) => (
              <Input
                id={id}
                type="email"
                placeholder="rupesh@example.com"
                value={formData.email}
                onChange={(value) => handleChange('email', value)}
                onBlur={() => handleBlur('email')}
                error={touched.email && !!errors.email}
              />
            )}
          </FormField>

          <FormField
            label="Phone"
            error={touched.phone && errors.phone}
          >
            {(id) => (
              <Input
                id={id}
                type="tel"
                placeholder="+91-9653248635"
                value={formData.phone}
                onChange={(value) => handleChange('phone', value)}
                onBlur={() => handleBlur('phone')}
                error={touched.phone && !!errors.phone}
              />
            )}
          </FormField>
        </div>

        <FormField
          label="Subject"
          required
          error={touched.subject && errors.subject}
        >
          {(id) => (
            <Input
              id={id}
              type="text"
              placeholder="How can we help you?"
              value={formData.subject}
              onChange={(value) => handleChange('subject', value)}
              onBlur={() => handleBlur('subject')}
              error={touched.subject && !!errors.subject}
            />
          )}
        </FormField>

        <FormField
          label="Message"
          required
          error={touched.message && errors.message}
        >
          {(id) => (
            <Textarea
              id={id}
              placeholder="Tell us more about your inquiry..."
              value={formData.message}
              onChange={(value) => handleChange('message', value)}
              onBlur={() => handleBlur('message')}
              error={touched.message && !!errors.message}
              rows={6}
              className={styles.messageTextarea}
            />
          )}
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
        >
          Send Message
        </Button>
      </form>
    </Card>
  );
}

'use client';
import { useState } from 'react';
import { User, UserCircle } from 'lucide-react';
import FormField from '../ui/Form/FormField';
import Input from '../ui/Form/Input';
import DatePicker from '../ui/Form/DatePicker';
import TimePicker from '../ui/Form/TimePicker';
import styles from './MatchingForm.module.css';

export default function PartnerSection({ title, partnerData, onChange }) {
    const [selectedGender, setSelectedGender] = useState('male');

    const handleGenderChange = (gender) => {
        setSelectedGender(gender);
        onChange({ ...partnerData, gender });
    };

    const handleFieldChange = (field, value) => {
        onChange({ ...partnerData, [field]: value });
    };

    return (
        <div className={styles.partnerSection}>
            <h3 className={styles.sectionHeader}>{title}</h3>
            
            {/* Gender Selection */}
            <div className={styles.genderSelection}>
                <button
                    type="button"
                    className={`${styles.genderOption} ${selectedGender === 'male' ? styles.selected : ''}`}
                    onClick={() => handleGenderChange('male')}
                    aria-label="Male"
                >
                    <User size={28} />
                </button>
                <button
                    type="button"
                    className={`${styles.genderOption} ${selectedGender === 'female' ? styles.selected : ''}`}
                    onClick={() => handleGenderChange('female')}
                    aria-label="Female"
                >
                    <UserCircle size={28} />
                </button>
            </div>

            {/* Form Fields */}
            <FormField label="Name" required>
                <Input
                    type="text"
                    placeholder="Enter name"
                    value={partnerData.name || ''}
                    onChange={(value) => handleFieldChange('name', value)}
                />
            </FormField>

            <FormField label="Date of Birth" required>
                <DatePicker
                    value={partnerData.date || ''}
                    onChange={(value) => handleFieldChange('date', value)}
                />
            </FormField>

            <FormField label="Time of Birth" required>
                <TimePicker
                    value={partnerData.time || ''}
                    onChange={(value) => handleFieldChange('time', value)}
                />
            </FormField>

            <FormField label="Place of Birth" required>
                <Input
                    type="text"
                    placeholder="Enter birth place"
                    value={partnerData.place || ''}
                    onChange={(value) => handleFieldChange('place', value)}
                />
            </FormField>
        </div>
    );
}

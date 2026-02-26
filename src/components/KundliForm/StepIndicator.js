'use client';

import styles from './KundliForm.module.css';

export default function StepIndicator({ currentStep, totalSteps }) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  const getStepStatus = (step) => {
    if (step < currentStep) return 'completed';
    if (step === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className={styles.stepIndicator}>
      {steps.map((step) => {
        const status = getStepStatus(step);
        return (
          <div key={step} className={`${styles.step} ${styles[status]}`}>
            <div className={styles.stepNumber}>
              {status === 'completed' ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Completed"
                >
                  <path
                    d="M13.3333 4L6 11.3333L2.66667 8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                step
              )}
            </div>
            <span className={styles.stepLabel}>Step {step}</span>
          </div>
        );
      })}
    </div>
  );
}

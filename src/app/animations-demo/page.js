/**
 * Animations Demo Page
 * 
 * Demonstrates all animation components and utilities
 * This is a development/testing page
 */

'use client';

import { useState } from 'react';
import ScrollAnimateSection from '@/components/ui/ScrollAnimateSection';
import Modal from '@/components/ui/Modal';
import Dropdown, { DropdownItem, DropdownDivider } from '@/components/ui/Dropdown';
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonCard, SkeletonButton } from '@/components/ui/Skeleton';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './page.module.css';

export default function AnimationsDemoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1>Animations & Transitions Demo</h1>
        <p>Comprehensive animation system for AstroSage UI</p>
      </div>

      {/* Scroll-Triggered Animations */}
      <section className={styles.section}>
        <h2>Scroll-Triggered Animations</h2>
        <p>Scroll down to see elements fade in as they enter the viewport</p>

        <div className={styles.grid}>
          <ScrollAnimateSection animation="fade-in-up">
            <Card>
              <h3>Fade In Up</h3>
              <p>This card fades in from below</p>
            </Card>
          </ScrollAnimateSection>

          <ScrollAnimateSection animation="fade-in-down" delay={100}>
            <Card>
              <h3>Fade In Down</h3>
              <p>This card fades in from above with 100ms delay</p>
            </Card>
          </ScrollAnimateSection>

          <ScrollAnimateSection animation="fade-in-left" delay={200}>
            <Card>
              <h3>Fade In Left</h3>
              <p>This card fades in from the left with 200ms delay</p>
            </Card>
          </ScrollAnimateSection>

          <ScrollAnimateSection animation="fade-in-right" delay={300}>
            <Card>
              <h3>Fade In Right</h3>
              <p>This card fades in from the right with 300ms delay</p>
            </Card>
          </ScrollAnimateSection>
        </div>
      </section>

      {/* Modal Animation */}
      <section className={styles.section}>
        <h2>Modal Animation</h2>
        <p>Scale and fade effect (300ms)</p>
        
        <Button onClick={() => setIsModalOpen(true)}>
          Open Modal
        </Button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
          size="md"
          footer={
            <>
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsModalOpen(false)}>
                Confirm
              </Button>
            </>
          }
        >
          <p>This modal animates with a scale and fade effect.</p>
          <p>It respects the prefers-reduced-motion setting.</p>
          <p>Press Escape or click outside to close.</p>
        </Modal>
      </section>

      {/* Dropdown Animation */}
      <section className={styles.section}>
        <h2>Dropdown Animation</h2>
        <p>Slide-down effect (250ms)</p>
        
        <div className={styles.dropdownDemo}>
          <Dropdown trigger="Left Aligned" align="left">
            <DropdownItem onClick={() => alert('Item 1')}>
              Menu Item 1
            </DropdownItem>
            <DropdownItem onClick={() => alert('Item 2')}>
              Menu Item 2
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem onClick={() => alert('Item 3')}>
              Menu Item 3
            </DropdownItem>
          </Dropdown>

          <Dropdown trigger="Right Aligned" align="right">
            <DropdownItem>Option A</DropdownItem>
            <DropdownItem>Option B</DropdownItem>
            <DropdownItem>Option C</DropdownItem>
          </Dropdown>
        </div>
      </section>

      {/* Loading States */}
      <section className={styles.section}>
        <h2>Loading State Animations</h2>
        <p>Spinners and skeleton screens</p>

        <div className={styles.loadingDemo}>
          <div>
            <h3>Spinners</h3>
            <div className={styles.spinners}>
              <div className="spinner" />
              <div className="spinner spinner-lg" />
            </div>
          </div>

          <div>
            <h3>Skeleton Screens</h3>
            <Button 
              variant="outline" 
              onClick={() => setShowSkeleton(!showSkeleton)}
            >
              Toggle Skeleton
            </Button>
            
            {showSkeleton ? (
              <div className={styles.skeletonDemo}>
                <SkeletonAvatar size={64} />
                <SkeletonText lines={3} />
                <SkeletonButton width={120} />
              </div>
            ) : (
              <div className={styles.skeletonDemo}>
                <div style={{ 
                  width: 64, 
                  height: 64, 
                  borderRadius: '50%', 
                  background: 'var(--color-primary)' 
                }} />
                <div>
                  <p>John Doe</p>
                  <p>Senior Astrologer</p>
                  <p>15 years experience</p>
                </div>
                <Button>Contact Now</Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hover Effects */}
      <section className={styles.section}>
        <h2>Hover Transition Effects</h2>
        <p>200-300ms transitions with ease-in-out timing</p>

        <div className={styles.grid}>
          <Card hoverable>
            <h3>Hoverable Card</h3>
            <p>Hover to see lift effect</p>
          </Card>

          <div className={styles.buttonGroup}>
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
          </div>
        </div>
      </section>

      {/* More Scroll Sections */}
      <ScrollAnimateSection animation="scale-in">
        <section className={styles.section}>
          <h2>Scale In Animation</h2>
          <p>This entire section scales in when scrolled into view</p>
        </section>
      </ScrollAnimateSection>

      <ScrollAnimateSection animation="fade-in">
        <section className={styles.section}>
          <h2>Simple Fade In</h2>
          <p>This section uses a simple fade without transform</p>
        </section>
      </ScrollAnimateSection>

      {/* Performance Notes */}
      <section className={styles.section}>
        <h2>Performance & Accessibility</h2>
        <ul>
          <li>✅ All animations use transform and opacity only</li>
          <li>✅ Maximum duration: 600ms</li>
          <li>✅ Respects prefers-reduced-motion</li>
          <li>✅ Intersection Observer for scroll animations</li>
          <li>✅ Keyboard accessible</li>
          <li>✅ ARIA attributes for screen readers</li>
        </ul>
      </section>
    </div>
  );
}

import React from 'react';
import styles from './AboutSection.module.css';

const AboutSection = () => {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.textContent}>
            <h2 className="section-title">About 360Spaces</h2>
            <p className="section-subtitle">
              We're passionate about creating immersive experiences that connect people with spaces in ways never before possible.
            </p>
            <div className={styles.description}>
              <p>
                Founded with a vision to revolutionize how we experience and interact with spaces, 360Spaces combines cutting-edge technology with creative storytelling. Our team of experienced professionals specializes in virtual reality, 360° photography, and immersive technology solutions.
              </p>
              <p>
                From real estate virtual tours that help buyers explore properties from anywhere in the world, to corporate presentations that engage audiences like never before, we create experiences that are both technically impressive and emotionally compelling.
              </p>
            </div>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>500+</div>
                <div className={styles.statLabel}>Projects Completed</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>50+</div>
                <div className={styles.statLabel}>Happy Clients</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>5+</div>
                <div className={styles.statLabel}>Years Experience</div>
              </div>
            </div>
          </div>
          <div className={styles.imageContent}>
            <div className={styles.imagePlaceholder}>
              <div className={styles.placeholderText}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21,15 16,10 5,21"/>
                </svg>
                <p>360° Experience Preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

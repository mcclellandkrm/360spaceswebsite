import React from 'react';
import styles from './AboutSection.module.css';
import MonthlyChart from './MonthlyChart';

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
                <div className={styles.statNumber}>200+</div>
                <div className={styles.statLabel}>Spaces Transformed</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>50+</div>
                <div className={styles.statLabel}>Industry Leaders</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>12</div>
                <div className={styles.statLabel}>Industry Sectorse</div>
              </div>
            </div>
          </div>
          <div className={styles.imageContent}>
            <div className={styles.imagePlaceholder}>
              <MonthlyChart />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

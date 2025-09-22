import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.videoBackground}>
        <video 
          className={styles.heroVideo}
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Fallback background image if video doesn't load */}
        <div className={styles.fallbackBackground}></div>
        <div className={styles.videoOverlay}></div>
      </div>
      
      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>
          Transform your business with a virtual tour
        </h1>
        <p className={styles.subtitle}>
          Unlock new possibilities with a custom virtual tour
        </p>
        <div className={styles.description}>
          <p>
            For over 12 years, we've helped leading brands and local businesses create powerful digital experiences, from immersive Google tours to detailed virtual twins for space management and internal training.
          </p>
          <p>
            Whatever your sector, we deliver innovative, tailored solutions that help you save time, improve efficiency, and engage your audience.
          </p>
        </div>
        <div className={styles.actions}>
          <a 
            href="https://cal.com/karl-mcclelland-m2ppu8/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            <div className={styles.profileImage}>
              <img src="/karl-profile.jpg" alt="Karl McClelland" onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }} />
              <div className={styles.profilePlaceholder}>KM</div>
            </div>
            Book a Call with Karl
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

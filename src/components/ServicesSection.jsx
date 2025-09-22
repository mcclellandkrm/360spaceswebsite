import React from 'react';
import styles from './ServicesSection.module.css';

const ServicesSection = () => {
  const services = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polygon points="10,8 16,12 10,16 10,8"/>
        </svg>
      ),
      title: "360° Virtual Tours",
      description: "Immersive virtual tours for real estate, hospitality, and commercial properties that allow viewers to explore spaces from anywhere.",
      features: ["High-resolution 360° photography", "Interactive hotspots", "Mobile-optimized viewing", "Custom branding"]
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      ),
      title: "VR Experiences",
      description: "Custom virtual reality applications and experiences that transport users to new worlds and enhance engagement.",
      features: ["Custom VR applications", "Oculus & HTC Vive support", "Interactive 3D environments", "Multi-user experiences"]
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      ),
      title: "Interactive Presentations",
      description: "Engaging corporate presentations and training materials that combine 360° content with interactive elements.",
      features: ["Interactive hotspots", "Custom navigation", "Analytics tracking", "Multi-platform delivery"]
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21,15 16,10 5,21"/>
        </svg>
      ),
      title: "360° Photography",
      description: "Professional 360° photography services for marketing, documentation, and virtual tour creation.",
      features: ["Professional equipment", "High-resolution output", "Multiple format support", "Quick turnaround"]
    }
  ];

  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          We offer comprehensive 360° and VR solutions tailored to your specific needs and industry requirements.
        </p>
        
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                {service.icon}
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
              <ul className={styles.serviceFeatures}>
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.featureItem}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className={styles.ctaSection}>
          <h3 className={styles.ctaTitle}>Ready to Get Started?</h3>
          <p className={styles.ctaDescription}>
            Let's discuss how we can help bring your vision to life with immersive 360° experiences.
          </p>
          <a href="#contact" className={styles.ctaButton}>
            Contact Us Today
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

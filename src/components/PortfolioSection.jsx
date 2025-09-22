import React, { useState } from 'react';
import styles from './PortfolioSection.module.css';

const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const portfolioItems = [
    {
      id: 1,
      category: 'real-estate',
      title: 'Luxury Villa Virtual Tour',
      description: 'Immersive 360° tour of a luxury villa with interactive hotspots and detailed property information.',
      image: '/api/placeholder/400/300',
      tags: ['360° Tour', 'Real Estate', 'Interactive']
    },
    {
      id: 2,
      category: 'corporate',
      title: 'Corporate Office VR Experience',
      description: 'Virtual reality experience showcasing corporate headquarters with interactive meeting rooms.',
      image: '/api/placeholder/400/300',
      tags: ['VR', 'Corporate', 'Interactive']
    },
    {
      id: 3,
      category: 'hospitality',
      title: 'Hotel Suite 360° Experience',
      description: 'Complete hotel suite tour with booking integration and virtual concierge services.',
      image: '/api/placeholder/400/300',
      tags: ['360° Tour', 'Hospitality', 'Booking']
    },
    {
      id: 4,
      category: 'education',
      title: 'Virtual Museum Tour',
      description: 'Educational VR experience allowing visitors to explore historical artifacts in 3D.',
      image: '/api/placeholder/400/300',
      tags: ['VR', 'Education', '3D']
    },
    {
      id: 5,
      category: 'real-estate',
      title: 'Commercial Property Showcase',
      description: 'Interactive 360° tour of commercial spaces with floor plan integration.',
      image: '/api/placeholder/400/300',
      tags: ['360° Tour', 'Commercial', 'Floor Plans']
    },
    {
      id: 6,
      category: 'corporate',
      title: 'Product Launch VR Demo',
      description: 'Immersive product demonstration experience for corporate clients.',
      image: '/api/placeholder/400/300',
      tags: ['VR', 'Product Demo', 'Corporate']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'real-estate', label: 'Real Estate' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'hospitality', label: 'Hospitality' },
    { id: 'education', label: 'Education' }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className="container">
        <h2 className="section-title">Our Portfolio</h2>
        <p className="section-subtitle">
          Explore some of our recent projects and see how we've helped clients create immersive experiences.
        </p>

        <div className={styles.filterButtons}>
          {categories.map(category => (
            <button
              key={category.id}
              className={`${styles.filterButton} ${activeFilter === category.id ? styles.active : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className={styles.portfolioGrid}>
          {filteredItems.map(item => (
            <div key={item.id} className={styles.portfolioItem}>
              <div className={styles.portfolioImage}>
                <div className={styles.imagePlaceholder}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21,15 16,10 5,21"/>
                  </svg>
                  <p>360° Preview</p>
                </div>
                <div className={styles.overlay}>
                  <button className={styles.viewButton}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                    View Project
                  </button>
                </div>
              </div>
              <div className={styles.portfolioContent}>
                <h3 className={styles.portfolioTitle}>{item.title}</h3>
                <p className={styles.portfolioDescription}>{item.description}</p>
                <div className={styles.portfolioTags}>
                  {item.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.portfolioCta}>
          <h3 className={styles.ctaTitle}>Interested in Our Work?</h3>
          <p className={styles.ctaDescription}>
            Let's discuss how we can create an immersive experience for your project.
          </p>
          <a href="#contact" className={styles.ctaButton}>
            Start Your Project
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

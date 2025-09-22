import React, { useState } from 'react';
import styles from './CaseStudies.module.css';

const CaseStudies = () => {
  const [selectedCase, setSelectedCase] = useState(null);

  const caseStudies = [
    {
      id: 1,
      title: "Limavady High School Virtual Tour",
      category: "Education",
      subcategory: "School",
      logo: "SOLA NOBILITA",
      image: "/case-studies/limavady-school.jpg",
      description: "Interactive virtual tour showcasing the school's facilities and sports areas",
      features: [
        "Aerial Sports 1",
        "Aerial Sports 2", 
        "Aerial Sports 3"
      ],
      activeFeature: "Aerial Sports 2"
    },
    {
      id: 2,
      title: "Violator Branding Project",
      category: "Violator",
      subcategory: "Branding",
      logo: "VIOLATOR",
      image: "/case-studies/violator-branding.jpg",
      description: "Brand identity and visual design for sports facility management",
      features: [
        "Brand Guidelines",
        "Visual Identity",
        "Marketing Materials"
      ],
      activeFeature: "Visual Identity"
    },
    {
      id: 3,
      title: "Gardner Branding Initiative",
      category: "Gardner",
      subcategory: "Branding",
      logo: "GARDNER",
      image: "/case-studies/gardner-branding.jpg",
      description: "Comprehensive branding solution for educational facility management",
      features: [
        "Logo Design",
        "Brand Strategy",
        "Implementation"
      ],
      activeFeature: "Brand Strategy"
    },
    {
      id: 4,
      title: "Corporate Office Virtual Tour",
      category: "Corporate",
      subcategory: "Office",
      logo: "CORP",
      image: "/case-studies/corporate-office.jpg",
      description: "Professional virtual tour for corporate headquarters and meeting spaces",
      features: [
        "Meeting Rooms",
        "Reception Areas",
        "Work Spaces"
      ],
      activeFeature: "Meeting Rooms"
    }
  ];

  const openCaseStudy = (caseStudy) => {
    setSelectedCase(caseStudy);
  };

  const closeCaseStudy = () => {
    setSelectedCase(null);
  };

  return (
    <section className={styles.caseStudies}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Case Studies</h2>
          <p className={styles.subtitle}>
            Explore our portfolio of successful virtual tour implementations across various industries
          </p>
        </div>

        <div className={styles.caseGrid}>
          {caseStudies.map((caseStudy) => (
            <div 
              key={caseStudy.id} 
              className={styles.caseCard}
              onClick={() => openCaseStudy(caseStudy)}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardLogo}>
                  <span>{caseStudy.logo}</span>
                </div>
                <h3 className={styles.cardTitle}>{caseStudy.title}</h3>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.sidebar}>
                  <div className={styles.sidebarHeader}>Main Menu</div>
                  <ul className={styles.sidebarMenu}>
                    {caseStudy.features.map((feature, index) => (
                      <li 
                        key={index}
                        className={`${styles.menuItem} ${
                          feature === caseStudy.activeFeature ? styles.active : ''
                        }`}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.sidebarIcons}>
                    <div className={styles.icon}>👤</div>
                    <div className={styles.icon}>📍</div>
                    <div className={styles.icon}>⚙️</div>
                  </div>
                </div>

                <div className={styles.mainContent}>
                  <div className={styles.contentImage}>
                    <div className={styles.imagePlaceholder}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21,15 16,10 5,21"/>
                      </svg>
                      <p>Virtual Tour Preview</p>
                    </div>
                    <div className={styles.menuToggle}>☰</div>
                  </div>
                </div>
              </div>

              <div className={styles.cardOverlay}>
                <div className={styles.overlayCategory}>
                  <div className={styles.categoryMain}>{caseStudy.category}</div>
                  <div className={styles.categorySub}>{caseStudy.subcategory}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedCase && (
          <div className={styles.modal} onClick={closeCaseStudy}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeButton} onClick={closeCaseStudy}>×</button>
              <h3 className={styles.modalTitle}>{selectedCase.title}</h3>
              <p className={styles.modalDescription}>{selectedCase.description}</p>
              <div className={styles.modalFeatures}>
                <h4>Features:</h4>
                <ul>
                  {selectedCase.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudies;

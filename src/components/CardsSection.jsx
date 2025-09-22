import React from 'react';
import styles from './CardsSection.module.css';
import magIcon from '../images/cardsection-images/mag-icon.svg';
import planningIcon from '../images/cardsection-images/planning-icon.svg';
import planningIcon2 from '../images/cardsection-images/planning-icon2.svg';
import trainingIcon from '../images/cardsection-images/training-icon.svg';

const CardsSection = () => {
  const cards = [
    {
      icon: <img src={magIcon} alt="Security Search Icon" width={80} height={80} />,
      category: "SECURITY & RISK ASSESSMENT",
      title: "Pinpoint Problems, Prevent Pitfalls",
      description: "Proactively identify layout inefficiencies, security vulnerabilities, and logistical bottlenecks. From footfall patterns to fire exits, gain a comprehensive view to spot issues before they escalate."
    },
    {
      icon: <img src={planningIcon} alt="Strategic Planning Icon" width={80} height={80} />,
      category: "STRATEGIC PLANNING",
      title: "Decision-Making, Elevated",
      description: "Simulate and analyze changes to optimize layouts, product placement, and operational flow. Test scenarios virtually to ensure every strategic choice delivers maximum impact."
    },
    {
      icon: <img src={trainingIcon} alt="Training Icon" width={80} height={80} />,
      category: "TRAINING & ONBOARDING",
      title: "Immersive Learning That Sticks",
      description: "Rapidly train new team members with immersive virtual tours of your entire operation. Provide comprehensive, risk-free orientation to safety protocols and operational procedures."
    },
    {
      icon: <img src={planningIcon2} alt="Future Planning Icon" width={80} height={80} />,
      category: "FUTURE-PROOFING",
      title: "Strategic Planning, Simplified",
      description: "Effortlessly map out future renovations, security upgrades, and new integrations. Visualize and collaborate on modifications without ever leaving the office."
    }
  ];

  return (
    <section className={styles.cardsSection}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Beyond Tours. Pure Transformation.</h2>
          <p className={styles.subtitle}>
            Discover how 360° technology transforms the way you see, plan, and optimize your spaces
          </p>
        </div>
        
        <div className={styles.cardsGrid}>
          {cards.map((card, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardIcon}>
                {card.icon}
              </div>
              <div className={styles.cardContent}>
                <div className={styles.cardCategory}>{card.category}</div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDescription}>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardsSection;

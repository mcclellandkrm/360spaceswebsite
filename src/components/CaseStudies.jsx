import React from 'react';
import { motion } from 'framer-motion';
import styles from './CaseStudies.module.css';
import limavadyImg from '../images/casestudies-images/limavady-case.png';
import bandqImg from '../images/casestudies-images/bandq.png';


const caseStudies = [
  {
    id: 1,
    businessName: 'Limavady High School',
    projectType: 'Custom Virtual Tour',
    highlights: [
      'Increased user engagement by 40%',
      'Implemented responsive design',
      'Optimized load times by 50%'
    ],
    backgroundImage: limavadyImg
  },
  {
    id: 2,
    businessName: 'Kingfisher Group',
    projectType: 'Custom Virtual Tour',
    highlights: [
      'Multi-store photography',
      'Drone/Aerial imagery',
      'Managerial internal'
    ],
    backgroundImage: bandqImg
  },
  {
    id: 3,
    businessName: 'RetailMax',
    projectType: 'E-commerce Platform',
    highlights: [
      'Expanded online sales by 60%',
      'Customized user dashboards',
      'Enhanced security protocols'
    ],
    backgroundImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop'
  },
  {
    id: 4,
    businessName: 'HealthFirst Clinic',
    projectType: 'Data Analytics',
    highlights: [
      'Automated patient insights',
      'Improved decision-making',
      'Reduced operational costs by 30%'
    ],
    backgroundImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=800&fit=crop'
  }
];

const CaseStudies = () => {
  return (
    <section className={styles.caseStudiesAlt}>
      <div className="container">
        <div className={styles.headerAlt}>
          <h2 className={styles.titleAlt}>Case Studies</h2>
          <p className={styles.subtitleAlt}>Explore our successful projects and their impact.</p>
        </div>
        <div className={styles.gridAlt}>
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: study.id * 0.05 }}
              className={styles.cardAlt}
              style={{ backgroundImage: `url(${study.backgroundImage})` }}
            >
              <div className={styles.overlayAlt} />
              <div className={styles.contentAlt}>
                <h3 className={styles.businessAlt}>{study.businessName}</h3>
                <p className={styles.projectAlt}>{study.projectType}</p>
                <ul className={styles.highlightsAlt}>
                  {study.highlights.map((h, i) => (
                    <li key={i} className={styles.highlightItemAlt}>
                      <span className={styles.bulletAlt}>•</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <button className={styles.buttonAlt}>View Case Study</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;

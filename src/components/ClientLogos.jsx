import React from 'react';
import styles from './ClientLogos.module.css';
import bandq from '../images/client-logos/bandq-logo.svg';
import ea from '../images/client-logos/ea-logo.svg';
import goh from '../images/client-logos/goh-logo.svg';
import hilti from '../images/client-logos/hilti-logo.svg';
import hyundai from '../images/client-logos/hyundai-logo.svg';
import lyric from '../images/client-logos/lyric-logo.svg';
import odyssey from '../images/client-logos/odyssey-logo.svg';
import skoda from '../images/client-logos/skoda-logo.svg';
import sse from '../images/client-logos/sse-logo.svg';
import toyota from '../images/client-logos/toyota-logo.svg';
import niScreen from '../images/client-logos/ni-screen-logo.png';

const ClientLogos = () => {
  const clientLogos = [
    { name: 'Hyundai', logo: hyundai },
    { name: 'Škoda', logo: skoda },
    { name: 'Hilti', logo: hilti },
    { name: 'Toyota', logo: toyota },
    { name: 'B&Q', logo: bandq },
    { name: 'SSE', logo: sse },
    { name: 'Lyric', logo: lyric },
    { name: 'Odyssey', logo: odyssey },
    { name: 'EA', logo: ea },
    { name: 'Government of Honduras', logo: goh },
    { name: 'Northern Ireland Screen', logo: niScreen },
  ];

  // Duplicate the logos array to create seamless scrolling
  const duplicatedLogos = [...clientLogos, ...clientLogos];

  return (
    <section className={styles.clientLogos}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Trusted by Industry Leaders</h2>
          <p className={styles.description}>
            Forward-thinking managers, brands and organisations trust us to create high-impact virtual tours that showcase, plan, and transform their spaces.
          </p>
        </div>
        
        <div className={styles.logosContainer}>
          <div className={styles.logosTrack}>
            {duplicatedLogos.map((client, index) => (
              <div key={`${client.name}-${index}`} className={styles.logoItem}>
                <div className={styles.logoPlaceholder}>
                  <img src={client.logo} alt={client.name} className={styles.logoImage} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>INDUSTRY LEADERS</div>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>12</div>
            <div className={styles.statLabel}>INDUSTRY SECTORS</div>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>200+</div>
            <div className={styles.statLabel}>SPACES TRANSFORMED</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;

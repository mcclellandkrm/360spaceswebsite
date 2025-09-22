import React, { useMemo } from 'react';
import styles from './MainFocusSection.module.css';

const focusItems = [
  {
    key: 'marketing',
    title: 'Marketing & Business Development',
    description: 'Drive growth through immersive virtual experiences. Showcase properties, products, and services with interactive tours that convert prospects into customers.',
    ctaText: 'Drive Growth',
    href: '/marketing-business-development',
    alt: 'Marketing and Business Development',
  },
  {
    key: 'operations',
    title: 'Operational Efficiency & Planning',
    description: 'Optimize workflows and reduce costs through data-driven insights. Streamline operations with virtual planning tools that identify bottlenecks and opportunities.',
    ctaText: 'Optimize Operations',
    href: '/operational-efficiency-planning',
    alt: 'Operational Efficiency and Planning',
  },
  {
    key: 'customer',
    title: 'Customer Experience & Accessibility',
    description: 'Differentiate through accessibility and transparency. Build trust, increase satisfaction, and create inclusive experiences that drive loyalty and revenue.',
    ctaText: 'Enhance Experience',
    href: '/customer-experience-accessibility',
    alt: 'Customer Experience and Accessibility',
  },
  {
    key: 'sectors',
    title: 'Sector-Specific Applications',
    description: 'Tailored solutions for your industry. From real estate to retail, healthcare to hospitality, leverage sector-specific features that deliver measurable results.',
    ctaText: 'Explore Solutions',
    href: '/sector-specific-applications',
    alt: 'Sector Specific Applications',
  },
];

function resolveImageSrc(imagesMap, key) {
  // Try exact matches first
  const candidates = [
    `/${key}.png`,
    `/main-${key}.png`,
    `/${key}-image.png`,
  ];
  for (const rel of candidates) {
    if (imagesMap[rel]) return imagesMap[rel];
  }
  // Try any image containing the key
  const fuzzy = Object.entries(imagesMap).find(([relPath]) => relPath.includes(key));
  return fuzzy ? fuzzy[1] : null;
}

const MainFocusSection = () => {
  // Auto-import any PNGs placed into src/images/mainfocus-images
  const images = useMemo(() => {
    const modules = import.meta.glob('../images/mainfocus-images/**/*.png', { eager: true, as: 'url' });
    // Normalize to paths relative to folder for easier lookup
    const normalized = {};
    Object.entries(modules).forEach(([fullPath, url]) => {
      const rel = fullPath.replace(/.*mainfocus-images/, '');
      normalized[rel] = url;
    });
    return normalized;
  }, []);

  return (
    <section className={styles.mainFocus}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.eyebrow}>Executive Intelligence.</h2>
          <h3 className={styles.title}>Strategic Advantage.</h3>
          <p className={styles.subtitle}>Four executive outcomes that turn insight into action.</p>
        </div>

        <div className={styles.grid}>
          {focusItems.map((item) => {
            const src = resolveImageSrc(images, item.key);
            return (
              <a key={item.key} href={item.href} className={styles.card}>
                <div className={styles.cardMedia} aria-hidden={src ? 'false' : 'true'}>
                  {src ? (
                    <img src={src} alt={item.alt} className={styles.image} loading="lazy" />
                  ) : (
                    <div className={styles.imageFallback}>
                      <div className={styles.iconRing}>
                        <div className={styles.icon}></div>
                        <div className={styles.icon}></div>
                        <div className={styles.icon}></div>
                        <div className={styles.icon}></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className={styles.cardBody}>
                  <h4 className={styles.cardTitle}>{item.title}</h4>
                  <p className={styles.cardDescription}>{item.description}</p>
                  <div className={styles.cardCta}>
                    <span className={styles.ctaText}>{item.ctaText}</span>
                    <svg className={styles.ctaArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                    </svg>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MainFocusSection;



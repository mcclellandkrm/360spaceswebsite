import React, { useState } from 'react';
import styles from './Navbar.module.css';
import logo from '../images/site-images/360spaceslogo.svg';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mainFocusOpen, setMainFocusOpen] = useState(false);
  
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <a href="/" className={styles.logoLink}>
          <img src={logo} className={styles.logoImg} alt="360 Spaces Logo" />
        </a>
        <div className={styles.spacer}></div>
        <div className={`${styles.menu} ${menuOpen ? styles.menuOpen : ''}`}> 
          <div 
            className={styles.dropdown}
            onMouseEnter={() => setMainFocusOpen(true)}
            onMouseLeave={() => setMainFocusOpen(false)}
          >
            <a 
              href="#" 
              className={styles.menuItem}
            >
              Main Focus+
            </a>
            {mainFocusOpen && (
              <div className={styles.dropdownMenu}>
                <a href="/marketing-business-development" className={styles.dropdownItem}>Marketing & Business Development</a>
                <a href="/operational-efficiency-planning" className={styles.dropdownItem}>Operational Efficiency & Planning</a>
                <a href="/customer-experience-accessibility" className={styles.dropdownItem}>Customer Experience & Accessibility</a>
                <a href="/sector-specific-applications" className={styles.dropdownItem}>Sector-Specific Applications</a>
              </div>
            )}
          </div>
          <a href="#" className={styles.menuItem}>Case Studies</a>
          <a href="#" className={styles.menuItem}>Careers</a>
          <a href="#" className={styles.menuItem}>Projects</a>
          <a href="#" className={styles.ctaButton}>Contact us</a>
        </div>
        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
         aria-label="Toggle menu"
        >
          <span className={styles.menuIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="4" width="24" height="2" rx="1" fill="currentColor" />
              <rect y="11" width="24" height="2" rx="1" fill="currentColor" />
              <rect y="18" width="24" height="2" rx="1" fill="currentColor" />
            </svg>
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
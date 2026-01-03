import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './navbar.module.less';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navItems = [
    { name: 'Intro', path: '/intro' },
    { name: 'Education', path: '/education' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    // { name: 'Other', path: '/other' }
  ];

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Website Logo/Title */}
        <div className={styles.logo}>
          <Link to="/">Yaoning Ge</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className={`${styles.navLink} ${
                pathname === item.path ? styles.active : ''
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger Menu Button */}
        <button 
          className={styles.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`} />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={styles.mobileLink}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
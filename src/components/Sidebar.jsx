import React from 'react';
import styles from '../styles/Sidebar.module.css';

const navigationItems = [
  'Overview',
  'Transactions',
  'Products',
  'Reports',
  'Settings',
];

export default function Sidebar({
  activeItem = 'Overview',
  isOpen = false,
  onClose = () => {},
}) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          className={styles.overlay}
          aria-label="Close navigation menu"
          onClick={onClose}
        />
      )}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.brand}>
          <div className={styles.brandInfo}>
            <span className={styles.brandMark}>B</span>
            <span className={styles.brandName}>BRIGHT RETAIL</span>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <nav className={styles.navigation} aria-label="Main navigation">
          {navigationItems.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.navItem} ${
                activeItem === item ? styles.active : ''
              }`}
              aria-current={activeItem === item ? 'page' : undefined}
              onClick={onClose}
            >
              <span className={styles.navIcon} aria-hidden="true">□</span>
              <span>{item}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
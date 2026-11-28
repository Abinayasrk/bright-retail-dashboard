import React from 'react';
import styles from '../styles/DashboardHeader.module.css';

export default function DashboardHeader({ onMenuClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.headingGroup}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          ☰
        </button>

        <div>
          <h1>Dashboard overview</h1>
          <p>Monitor orders, revenue and transactions</p>
        </div>
      </div>

      <div className={styles.dateDisplay}>
        Oct–Nov 2026
      </div>
    </header>
  );
}
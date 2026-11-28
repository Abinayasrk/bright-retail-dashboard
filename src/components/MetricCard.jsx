import React from 'react';
import styles from '../styles/MetricCard.module.css';

export default function MetricCard({
  label,
  value,
  description,
}) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>{label}</p>

      <h2 className={styles.value}>{value}</h2>

      <p className={styles.description}>
        {description}
      </p>
    </article>
  );
}
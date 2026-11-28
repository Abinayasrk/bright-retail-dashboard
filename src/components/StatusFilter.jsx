import React from 'react';
import styles from '../styles/Filters.module.css';

export default function StatusFilter({
  status,
  onStatusChange,
}) {
  return (
    <label className={styles.statusFilter}>
      <span>Status</span>
      <select
        className={styles.statusSelect}
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value)
        }
      >
        <option value="All">All Statuses</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
        <option value="Refunded">Refunded</option>
        <option value="Failed">Failed</option>
      </select>
    </label>
  );
}
import React from 'react';
import styles from '../styles/Filters.module.css';

export default function DateRangeFilter({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}) {
  return (
    <div className={styles.dateFilters}>
      <label>
        From
        <input
          type="date"
          value={startDate}
          onChange={(event) =>
            onStartDateChange(event.target.value)
          }
        />
      </label>

      <label>
        To
        <input
          type="date"
          value={endDate}
          min={startDate || undefined}
          onChange={(event) =>
            onEndDateChange(event.target.value)
          }
        />
      </label>
    </div>
  );
}
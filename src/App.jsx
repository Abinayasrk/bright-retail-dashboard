import React, { useEffect, useMemo, useState } from 'react';
import styles from './styles/App.module.css';

import Sidebar from './components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import MetricCard from './components/MetricCard';
import TransactionTable from './components/TransactionTable';
import DateRangeFilter from './components/DateRangeFilter';
import StatusFilter from './components/StatusFilter';

import {
  filterTransactions,
  calculateMetrics,
} from './utils/filters';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const response = await fetch(
          'http://localhost:8765/api/transactions'
        );

        if (!response.ok) {
          throw new Error('Unable to load transactions.');
        }

        const data = await response.json();

        setTransactions(
          Array.isArray(data) ? data : data.transactions || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, []);

  const filteredTransactions = useMemo(
    () =>
      filterTransactions(
        transactions,
        startDate,
        endDate,
        status
      ),
    [transactions, startDate, endDate, status]
  );

  const metrics = calculateMetrics(filteredTransactions);

  return (
    <div className={styles.dashboard}>
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <main className={styles.workspace}>
        <DashboardHeader
          onMenuClick={() => setMenuOpen(true)}
        />

        {loading && <p>Loading transactions...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && (
          <>
            <section className={styles.filters}>
              <DateRangeFilter
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
              />

              <StatusFilter
                status={status}
                onStatusChange={setStatus}
              />
            </section>

            <section className={styles.metrics}>
              <MetricCard
                label="Gross Sales"
                value={`₹${metrics.grossSales.toLocaleString('en-IN')}`}
                description="Completed transaction sales"
              />

              <MetricCard
                label="Completed Orders"
                value={metrics.completedOrders}
                description="Successfully completed"
              />

              <MetricCard
                label="Pending Orders"
                value={metrics.pendingOrders}
                description="Awaiting completion"
              />

              <MetricCard
                label="Refunds"
                value={metrics.refunds}
                description={`${metrics.failedTransactions} failed transactions`}
              />
            </section>

            <TransactionTable
              transactions={filteredTransactions}
            />
          </>
        )}
      </main>
    </div>
  );
}
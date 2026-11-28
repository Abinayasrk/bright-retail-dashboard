import React, { useEffect, useMemo, useState } from 'react';
import styles from '../styles/TransactionTable.module.css';

const ITEMS_PER_PAGE = 10;

export default function TransactionTable({ transactions = [] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({
    key: '',
    direction: 'asc',
  });

  const sortedTransactions = useMemo(() => {
    if (!sortConfig.key) return transactions;

    return [...transactions].sort((a, b) => {
      let comparison = 0;

      if (sortConfig.key === 'amount_inr') {
        comparison =
          Number(a.amount_inr) - Number(b.amount_inr);
      } else if (sortConfig.key === 'date') {
        comparison = a.date.localeCompare(b.date);
      } else if (sortConfig.key === 'transaction_id') {
        comparison = a.transaction_id.localeCompare(
          b.transaction_id,
          undefined,
          { numeric: true }
        );
      }

      return sortConfig.direction === 'asc'
        ? comparison
        : -comparison;
    });
  }, [transactions, sortConfig]);

  const totalPages = Math.ceil(
    sortedTransactions.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(
    startIndex + ITEMS_PER_PAGE,
    sortedTransactions.length
  );

  const currentTransactions = sortedTransactions.slice(
    startIndex,
    endIndex
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [transactions, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === 'asc'
          ? 'desc'
          : 'asc',
    }));
  };

  const sortIndicator = (key) => {
    if (sortConfig.key !== key) return '↕';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <section className={styles.container}>
      <div className={styles.heading}>
        <div>
          <h2>Recent transactions</h2>
          <p>Monitor your latest sales activity</p>
        </div>
        <span>{sortedTransactions.length} Transactions</span>
      </div>

      {/* Desktop and Tablet Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  className={styles.sortButton}
                  onClick={() => handleSort('transaction_id')}
                >
                  Transaction ID {sortIndicator('transaction_id')}
                </button>
              </th>
              <th>Product</th>
              <th>Customer</th>
              <th>
                <button
                  type="button"
                  className={styles.sortButton}
                  onClick={() => handleSort('date')}
                >
                  Date {sortIndicator('date')}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className={styles.sortButton}
                  onClick={() => handleSort('amount_inr')}
                >
                  Amount {sortIndicator('amount_inr')}
                </button>
              </th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {currentTransactions.length > 0 ? (
              currentTransactions.map((transaction) => (
                <tr key={transaction.transaction_id}>
                  <td>{transaction.transaction_id}</td>
                  <td>{transaction.product_name}</td>
                  <td>{transaction.customer_id}</td>
                  <td>{transaction.date}</td>
                  <td>
                    ₹{Number(transaction.amount_inr).toLocaleString('en-IN')}
                  </td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        styles[transaction.status.toLowerCase()]
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.empty}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Transaction Cards */}
      <div className={styles.mobileCards}>
        {currentTransactions.length > 0 ? (
          currentTransactions.map((transaction) => (
            <article
              className={styles.transactionCard}
              key={transaction.transaction_id}
            >
              <div className={styles.cardTop}>
                <div>
                  <span className={styles.cardLabel}>Transaction ID</span>
                  <strong>{transaction.transaction_id}</strong>
                </div>

                <span
                  className={`${styles.status} ${
                    styles[transaction.status.toLowerCase()]
                  }`}
                >
                  {transaction.status}
                </span>
              </div>

              <div className={styles.cardDetails}>
                <div>
                  <span className={styles.cardLabel}>Product</span>
                  <strong>{transaction.product_name}</strong>
                </div>

                <div>
                  <span className={styles.cardLabel}>Customer</span>
                  <strong>{transaction.customer_id}</strong>
                </div>

                <div>
                  <span className={styles.cardLabel}>Date</span>
                  <strong>{transaction.date}</strong>
                </div>

                <div>
                  <span className={styles.cardLabel}>Amount</span>
                  <strong>
                    ₹{Number(transaction.amount_inr).toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className={styles.empty}>No transactions found.</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Showing {startIndex + 1}–{endIndex} of {sortedTransactions.length}
          </span>

          <div className={styles.pageControls}>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ← Previous
            </button>

            <div className={styles.pageNumbers}>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    className={`${styles.pageNumber} ${
                      currentPage === page ? styles.currentPage : ''
                    }`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            <span className={styles.mobilePageInfo}>
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              className={styles.pageButton}
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
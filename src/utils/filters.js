// Filter transactions using date range and status

export const filterTransactions = (
  transactions,
  startDate = '',
  endDate = '',
  status = 'All'
) => {
  return transactions.filter((transaction) => {
    const transactionDate = transaction.date;

    const matchesStartDate =
      !startDate || transactionDate >= startDate;

    const matchesEndDate =
      !endDate || transactionDate <= endDate;

    const matchesStatus =
      status === 'All' || transaction.status === status;

    return (
      matchesStartDate &&
      matchesEndDate &&
      matchesStatus
    );
  });
};


// Calculate dashboard metrics

export const calculateMetrics = (transactions) => {
  const completedTransactions = transactions.filter(
    (item) => item.status === 'Completed'
  );

  const pendingTransactions = transactions.filter(
    (item) => item.status === 'Pending'
  );

  const refundedTransactions = transactions.filter(
    (item) => item.status === 'Refunded'
  );

  const failedTransactions = transactions.filter(
    (item) => item.status === 'Failed'
  );

  const grossSales = completedTransactions.reduce(
    (total, item) => total + Number(item.amount_inr),
    0
  );

  return {
    grossSales,
    completedOrders: completedTransactions.length,
    pendingOrders: pendingTransactions.length,
    refunds: refundedTransactions.length,
    failedTransactions: failedTransactions.length,
    totalTransactions: transactions.length,
  };
};
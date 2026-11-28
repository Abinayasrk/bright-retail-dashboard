# Component responsibilities (worker builds these)
- `Sidebar.jsx`: navigation + mobile adaptation.
- `DashboardHeader.jsx`: page title and account controls.
- `MetricCard.jsx`: reusable label/value/trend card (receives props).
- `TransactionTable.jsx`: receives filtered transaction array and renders accessible table.
- `DateRangeFilter.jsx`: receives date range and change callbacks.
- `StatusFilter.jsx`: receives current status and change callback.
- `src/utils/filters.js`: pure date/status predicate and KPI aggregation functions.
Only App.jsx is supplied as a working scaffold, not as the finished dashboard.

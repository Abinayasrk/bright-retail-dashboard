# Bright Retail Dashboard

A responsive retail operations dashboard built with React and Vite to monitor sales, orders, refunds, and transaction activity.

## 🌐 Live Demo

[View Bright Retail Dashboard](https://bright-retail-dashboard.vercel.app/)

## 📌 Project Overview

Bright Retail Dashboard provides a centralized view of retail transaction data. It helps users monitor business performance through key metrics, filter transactions, and navigate transaction records efficiently.

## ✨ Features

- Responsive dashboard for desktop, tablet, and mobile.
- Gross Sales calculation.
- Completed Orders tracking.
- Pending Orders tracking.
- Refund and Failed transaction counts.
- Date range filtering.
- Transaction status filtering.
- Combined date and status filtering.
- Transaction pagination.
- Mobile-friendly transaction cards.
- JSON-based transaction data loading.

## 🛠️ Technologies Used

- React
- JavaScript
- Vite
- CSS Modules
- HTML5
- Git & GitHub
- Vercel

## 📊 Dashboard Metrics

The dashboard currently displays:

| Metric | Value |
|---|---:|
| Gross Sales | ₹80,526 |
| Completed Orders | 48 |
| Pending Orders | 17 |
| Refunded Transactions | 9 |
| Failed Transactions | 6 |
| Total Transactions | 80 |

## 📁 Project Structure

```text
bright-retail-dashboard/
│
├── public/
│   └── transactions.json
│
├── src/
│   ├── components/
│   │   ├── DashboardHeader.jsx
│   │   ├── DateRangeFilter.jsx
│   │   ├── MetricCard.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatusFilter.jsx
│   │   └── TransactionTable.jsx
│   │
│   ├── styles/
│   │   ├── App.module.css
│   │   ├── DashboardHeader.module.css
│   │   ├── Filters.module.css
│   │   ├── MetricCard.module.css
│   │   ├── Sidebar.module.css
│   │   └── TransactionTable.module.css
│   │
│   ├── utils/
│   │   └── filters.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Abinayasrk/bright-retail-dashboard.git
```

### 2. Navigate to the Project

```bash
cd bright-retail-dashboard
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for Production

```bash
npm run build
```

## 🔍 Filtering and Calculations

The dashboard supports:

- Filtering transactions by start date and end date.
- Filtering by transaction status.
- Applying date and status filters together.
- Automatically recalculating dashboard metrics based on filtered transactions.
- Navigating transaction records using pagination.

## 📱 Responsive Design

The dashboard is designed for:

- Desktop
- Tablet
- Mobile

The mobile layout uses transaction cards and a navigation drawer for improved usability.

## 🚀 Deployment

The application is deployed using Vercel.

**Live URL:** https://bright-retail-dashboard.vercel.app/

## 👩‍💻 Author

**Abinaya**

GitHub: https://github.com/Abinayasrk

---

Built with React and Vite.

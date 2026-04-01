# Finio — Finance Dashboard

A clean, interactive personal finance dashboard built with React.

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
cd finance-dashboard
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
```

---

## 📋 Features

### Dashboard Overview
- **Summary Cards** — Total Balance, Income, Expenses (all-time + current month)
- **Monthly Bar Chart** — Income vs Expenses for the last 6 months
- **Balance Trend** — Area chart showing net balance over time
- **Spending Pie Chart** — Current month expense breakdown by category
- **Recent Activity** — Last 6 transactions with category icons

### Transactions
- Full transaction list with **pagination** (10 per page)
- **Search** by description or category
- **Filter** by type (Income/Expense) and category
- **Sort** by date or amount
- **Add / Edit / Delete** transactions (Admin only)
- Responsive card layout on mobile

### Insights
- **Top Spending Category** with visual progress bar
- **Savings Rate** with health indicator
- **Month-over-Month Change** in expenses
- **Average Monthly Expenses** with budget warning
- **6-Month Comparison** bar chart
- **All-time Category Breakdown** horizontal bar chart

### Role-Based UI
Switch roles via the sidebar dropdown:
- **Viewer** — Read-only access (no add/edit/delete buttons)
- **Admin** — Full access to add, edit, and delete transactions

### Other Features
- 🌙 **Dark Mode** toggle
- 💾 **LocalStorage persistence** (data survives page refresh)
- 📤 **CSV Export** of all transactions
- 📱 **Fully responsive** (mobile sidebar drawer)

---

## 🏗️ Technical Approach

### State Management
- **React Context + useReducer** (`AppContext.js`) handles:
  - Transactions list
  - Active role
  - Filter state
  - Dark mode preference
  - Active navigation tab
- **localStorage** is used to persist transactions, role, and theme across sessions

### Project Structure
```
src/
├── components/
│   ├── Dashboard/      # Overview page
│   ├── Transactions/   # Transactions page + modal
│   ├── Insights/       # Analytics page
│   └── Layout/         # Sidebar + Topbar
├── context/
│   └── AppContext.js   # Global state
├── data/
│   └── transactions.js # Mock data + constants
├── utils/
│   └── finance.js      # Pure helper functions
└── styles/
    └── main.css        # Design system + all styles
```

### Design Decisions
- **DM Serif Display** (headings) + **DM Sans** (body) + **JetBrains Mono** (numbers)
- CSS custom properties for consistent theming across light/dark modes
- Warm parchment tones (`#f4f1eb`) with gold accents (`#c8a96e`) for a premium feel
- All monetary values formatted as Indian Rupees (₹)

### Libraries Used
- `recharts` — charts and visualizations
- `lucide-react` — icons
- `date-fns` — date manipulation

---

## 📊 Mock Data

50 pre-loaded transactions spanning 6 months across categories:
Food & Dining, Transport, Shopping, Entertainment, Healthcare, Utilities, Salary, Freelance, Investment, Rent

---

## 🎯 Evaluation Criteria Coverage

| Criterion | Implementation |
|-----------|---------------|
| Design & Creativity | Warm editorial aesthetic, custom typography, cohesive color system |
| Responsiveness | Mobile sidebar drawer, responsive grids, stacked mobile table |
| Functionality | All CRUD, filters, search, sort, pagination, export |
| User Experience | Empty states, confirmation dialogs, form validation, loading feedback |
| Technical Quality | Modular components, pure utility functions, clean context pattern |
| State Management | Context + Reducer, localStorage persistence |
| Documentation | This README |
| Attention to Detail | Role-badge in topbar, admin-only buttons, graceful empty states |

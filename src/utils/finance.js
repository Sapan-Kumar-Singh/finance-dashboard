import { format, startOfMonth, endOfMonth, isWithinInterval, subMonths } from 'date-fns';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  return format(new Date(dateStr), 'dd MMM yyyy');
};

export const getMonthLabel = (date) => format(date, 'MMM yyyy');

export const getFilteredTransactions = (transactions, filters) => {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type);
  }

  if (filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category);
  }

  switch (filters.sortBy) {
    case 'date_desc':
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case 'date_asc':
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'amount_desc':
      result.sort((a, b) => b.amount - a.amount);
      break;
    case 'amount_asc':
      result.sort((a, b) => a.amount - b.amount);
      break;
    default:
      break;
  }

  return result;
};

export const getSummary = (transactions) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expenses, balance: income - expenses };
};

export const getMonthlyData = (transactions, months = 6) => {
  const today = new Date();
  return Array.from({ length: months }, (_, i) => {
    const date = subMonths(today, months - 1 - i);
    const start = startOfMonth(date);
    const end = endOfMonth(date);
    const monthTxs = transactions.filter(t =>
      isWithinInterval(new Date(t.date), { start, end })
    );
    const income = monthTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return {
      month: format(date, 'MMM'),
      income,
      expenses,
      balance: income - expenses,
    };
  });
};

export const getCategoryBreakdown = (transactions) => {
  const expenseTxs = transactions.filter(t => t.type === 'expense');
  const map = {};
  expenseTxs.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const getCurrentMonthTransactions = (transactions) => {
  const today = new Date();
  const start = startOfMonth(today);
  const end = endOfMonth(today);
  return transactions.filter(t => isWithinInterval(new Date(t.date), { start, end }));
};

export const getPrevMonthTransactions = (transactions) => {
  const prev = subMonths(new Date(), 1);
  const start = startOfMonth(prev);
  const end = endOfMonth(prev);
  return transactions.filter(t => isWithinInterval(new Date(t.date), { start, end }));
};

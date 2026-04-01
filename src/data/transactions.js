import { subDays, subMonths, format } from 'date-fns';

const today = new Date();

export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Salary',
  'Freelance',
  'Investment',
  'Rent',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#FF6B6B',
  'Transport': '#4ECDC4',
  'Shopping': '#FFE66D',
  'Entertainment': '#A78BFA',
  'Healthcare': '#F97316',
  'Utilities': '#60A5FA',
  'Salary': '#34D399',
  'Freelance': '#10B981',
  'Investment': '#06B6D4',
  'Rent': '#F87171',
};

export const generateTransactions = () => {
  const transactions = [
    // Current month
    { id: 1, date: format(subDays(today, 1), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary' },
    { id: 2, date: format(subDays(today, 2), 'yyyy-MM-dd'), description: 'Swiggy Order', amount: 450, type: 'expense', category: 'Food & Dining' },
    { id: 3, date: format(subDays(today, 3), 'yyyy-MM-dd'), description: 'Uber Ride', amount: 280, type: 'expense', category: 'Transport' },
    { id: 4, date: format(subDays(today, 4), 'yyyy-MM-dd'), description: 'Amazon Shopping', amount: 3200, type: 'expense', category: 'Shopping' },
    { id: 5, date: format(subDays(today, 5), 'yyyy-MM-dd'), description: 'Netflix Subscription', amount: 649, type: 'expense', category: 'Entertainment' },
    { id: 6, date: format(subDays(today, 6), 'yyyy-MM-dd'), description: 'Electricity Bill', amount: 1800, type: 'expense', category: 'Utilities' },
    { id: 7, date: format(subDays(today, 7), 'yyyy-MM-dd'), description: 'Freelance Project', amount: 25000, type: 'income', category: 'Freelance' },
    { id: 8, date: format(subDays(today, 8), 'yyyy-MM-dd'), description: 'Pharmacy', amount: 560, type: 'expense', category: 'Healthcare' },
    { id: 9, date: format(subDays(today, 9), 'yyyy-MM-dd'), description: 'Zomato Dinner', amount: 720, type: 'expense', category: 'Food & Dining' },
    { id: 10, date: format(subDays(today, 10), 'yyyy-MM-dd'), description: 'Mutual Fund SIP', amount: 10000, type: 'expense', category: 'Investment' },
    { id: 11, date: format(subDays(today, 12), 'yyyy-MM-dd'), description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent' },
    { id: 12, date: format(subDays(today, 13), 'yyyy-MM-dd'), description: 'Grocery Store', amount: 2100, type: 'expense', category: 'Food & Dining' },
    { id: 13, date: format(subDays(today, 14), 'yyyy-MM-dd'), description: 'Metro Card Recharge', amount: 500, type: 'expense', category: 'Transport' },
    { id: 14, date: format(subDays(today, 15), 'yyyy-MM-dd'), description: 'Myntra Purchase', amount: 1800, type: 'expense', category: 'Shopping' },
    { id: 15, date: format(subDays(today, 16), 'yyyy-MM-dd'), description: 'Movie Tickets', amount: 900, type: 'expense', category: 'Entertainment' },
    // Previous month
    { id: 16, date: format(subMonths(today, 1), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary' },
    { id: 17, date: format(subDays(subMonths(today, 1), 5), 'yyyy-MM-dd'), description: 'Freelance Work', amount: 15000, type: 'income', category: 'Freelance' },
    { id: 18, date: format(subDays(subMonths(today, 1), 7), 'yyyy-MM-dd'), description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent' },
    { id: 19, date: format(subDays(subMonths(today, 1), 10), 'yyyy-MM-dd'), description: 'Grocery Shopping', amount: 3400, type: 'expense', category: 'Food & Dining' },
    { id: 20, date: format(subDays(subMonths(today, 1), 12), 'yyyy-MM-dd'), description: 'Doctor Visit', amount: 1200, type: 'expense', category: 'Healthcare' },
    { id: 21, date: format(subDays(subMonths(today, 1), 15), 'yyyy-MM-dd'), description: 'Water & Gas Bills', amount: 1400, type: 'expense', category: 'Utilities' },
    { id: 22, date: format(subDays(subMonths(today, 1), 18), 'yyyy-MM-dd'), description: 'Weekend Shopping', amount: 5600, type: 'expense', category: 'Shopping' },
    { id: 23, date: format(subDays(subMonths(today, 1), 20), 'yyyy-MM-dd'), description: 'Ola Cabs', amount: 450, type: 'expense', category: 'Transport' },
    { id: 24, date: format(subDays(subMonths(today, 1), 22), 'yyyy-MM-dd'), description: 'Mutual Fund SIP', amount: 10000, type: 'expense', category: 'Investment' },
    { id: 25, date: format(subDays(subMonths(today, 1), 25), 'yyyy-MM-dd'), description: 'Concert Tickets', amount: 2400, type: 'expense', category: 'Entertainment' },
    // 2 months ago
    { id: 26, date: format(subMonths(today, 2), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary' },
    { id: 27, date: format(subDays(subMonths(today, 2), 3), 'yyyy-MM-dd'), description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent' },
    { id: 28, date: format(subDays(subMonths(today, 2), 8), 'yyyy-MM-dd'), description: 'Food Delivery', amount: 2800, type: 'expense', category: 'Food & Dining' },
    { id: 29, date: format(subDays(subMonths(today, 2), 14), 'yyyy-MM-dd'), description: 'Investment Returns', amount: 8500, type: 'income', category: 'Investment' },
    { id: 30, date: format(subDays(subMonths(today, 2), 20), 'yyyy-MM-dd'), description: 'Transport', amount: 700, type: 'expense', category: 'Transport' },
    { id: 31, date: format(subDays(subMonths(today, 2), 25), 'yyyy-MM-dd'), description: 'Electricity Bill', amount: 2100, type: 'expense', category: 'Utilities' },
    { id: 32, date: format(subDays(subMonths(today, 2), 28), 'yyyy-MM-dd'), description: 'Shopping Mall', amount: 4200, type: 'expense', category: 'Shopping' },
    // 3 months ago
    { id: 33, date: format(subMonths(today, 3), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary' },
    { id: 34, date: format(subDays(subMonths(today, 3), 5), 'yyyy-MM-dd'), description: 'Freelance Bonus', amount: 30000, type: 'income', category: 'Freelance' },
    { id: 35, date: format(subDays(subMonths(today, 3), 10), 'yyyy-MM-dd'), description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent' },
    { id: 36, date: format(subDays(subMonths(today, 3), 15), 'yyyy-MM-dd'), description: 'Medical Checkup', amount: 2500, type: 'expense', category: 'Healthcare' },
    { id: 37, date: format(subDays(subMonths(today, 3), 18), 'yyyy-MM-dd'), description: 'Streaming Services', amount: 1200, type: 'expense', category: 'Entertainment' },
    { id: 38, date: format(subDays(subMonths(today, 3), 22), 'yyyy-MM-dd'), description: 'Mutual Fund SIP', amount: 10000, type: 'expense', category: 'Investment' },
    { id: 39, date: format(subDays(subMonths(today, 3), 27), 'yyyy-MM-dd'), description: 'Groceries', amount: 3100, type: 'expense', category: 'Food & Dining' },
    // 4 months ago
    { id: 40, date: format(subMonths(today, 4), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary' },
    { id: 41, date: format(subDays(subMonths(today, 4), 3), 'yyyy-MM-dd'), description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent' },
    { id: 42, date: format(subDays(subMonths(today, 4), 9), 'yyyy-MM-dd'), description: 'Shopping', amount: 6800, type: 'expense', category: 'Shopping' },
    { id: 43, date: format(subDays(subMonths(today, 4), 15), 'yyyy-MM-dd'), description: 'Food & Dining', amount: 3900, type: 'expense', category: 'Food & Dining' },
    { id: 44, date: format(subDays(subMonths(today, 4), 20), 'yyyy-MM-dd'), description: 'Utilities', amount: 2300, type: 'expense', category: 'Utilities' },
    { id: 45, date: format(subDays(subMonths(today, 4), 25), 'yyyy-MM-dd'), description: 'Investment', amount: 10000, type: 'expense', category: 'Investment' },
    // 5 months ago
    { id: 46, date: format(subMonths(today, 5), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary' },
    { id: 47, date: format(subDays(subMonths(today, 5), 4), 'yyyy-MM-dd'), description: 'Freelance Work', amount: 20000, type: 'income', category: 'Freelance' },
    { id: 48, date: format(subDays(subMonths(today, 5), 6), 'yyyy-MM-dd'), description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent' },
    { id: 49, date: format(subDays(subMonths(today, 5), 12), 'yyyy-MM-dd'), description: 'Transport', amount: 900, type: 'expense', category: 'Transport' },
    { id: 50, date: format(subDays(subMonths(today, 5), 18), 'yyyy-MM-dd'), description: 'Entertainment', amount: 2100, type: 'expense', category: 'Entertainment' },
  ];

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const transactions = generateTransactions();

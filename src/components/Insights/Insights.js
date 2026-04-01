import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Award, Target, Zap, PiggyBank } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getSummary, getMonthlyData, getCategoryBreakdown,
  getCurrentMonthTransactions, getPrevMonthTransactions, formatCurrency
} from '../../utils/finance';
import { CATEGORY_COLORS } from '../../data/transactions';

const CATEGORY_EMOJI = {
  'Food & Dining': '🍜', 'Transport': '🚗', 'Shopping': '🛍️',
  'Entertainment': '🎬', 'Healthcare': '💊', 'Utilities': '⚡',
  'Salary': '💼', 'Freelance': '💻', 'Investment': '📈', 'Rent': '🏠',
};

export default function Insights() {
  const { state } = useApp();
  const allTx = state.transactions;
  const curMonth = getCurrentMonthTransactions(allTx);
  const prevMonth = getPrevMonthTransactions(allTx);
  const curSummary = getSummary(curMonth);
  const prevSummary = getSummary(prevMonth);
  const catBreakdown = getCategoryBreakdown(curMonth);
  const allCatBreakdown = getCategoryBreakdown(allTx);
  const monthly = getMonthlyData(allTx, 6);
  const totalExpenses = allTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const topCategory = catBreakdown[0];
  const savingsRate = curSummary.income > 0
    ? (((curSummary.income - curSummary.expenses) / curSummary.income) * 100).toFixed(1)
    : 0;

  const expenseChange = prevSummary.expenses > 0
    ? (((curSummary.expenses - prevSummary.expenses) / prevSummary.expenses) * 100).toFixed(1)
    : null;

  const incomeChange = prevSummary.income > 0
    ? (((curSummary.income - prevSummary.income) / prevSummary.income) * 100).toFixed(1)
    : null;

  const avgMonthlyExpense = monthly.reduce((s, m) => s + m.expenses, 0) / (monthly.filter(m => m.expenses > 0).length || 1);

  return (
    <div>
      {/* Key Insights Cards */}
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-icon" style={{ background: 'var(--accent-light)' }}>
            <Award size={20} color="var(--accent)" />
          </div>
          <h4>Top Spending Category</h4>
          {topCategory ? (
            <>
              <div className="insight-value">
                {CATEGORY_EMOJI[topCategory.name]} {topCategory.name}
              </div>
              <div className="insight-sub">{formatCurrency(topCategory.value)} this month</div>
              <div className="progress-bar" style={{ marginTop: 10 }}>
                <div className="progress-fill" style={{
                  width: curSummary.expenses > 0 ? `${(topCategory.value / curSummary.expenses * 100).toFixed(0)}%` : '0%',
                  background: CATEGORY_COLORS[topCategory.name]
                }} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                {curSummary.expenses > 0 ? `${(topCategory.value / curSummary.expenses * 100).toFixed(0)}%` : '0%'} of total expenses
              </div>
            </>
          ) : (
            <div className="insight-sub">No expenses this month</div>
          )}
        </div>

        <div className="insight-card">
          <div className="insight-icon" style={{ background: 'var(--green-light)' }}>
            <PiggyBank size={20} color="var(--green)" />
          </div>
          <h4>Savings Rate</h4>
          <div className="insight-value" style={{ color: Number(savingsRate) >= 20 ? 'var(--green)' : Number(savingsRate) < 0 ? 'var(--red)' : 'var(--accent)' }}>
            {savingsRate}%
          </div>
          <div className="insight-sub">
            {Number(savingsRate) >= 20 ? '✅ Healthy savings' : Number(savingsRate) < 0 ? '⚠️ Overspending' : '📊 Below target'}
          </div>
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{
              width: `${Math.min(Math.max(Number(savingsRate), 0), 100)}%`,
              background: Number(savingsRate) >= 20 ? 'var(--green)' : 'var(--accent)'
            }} />
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon" style={{ background: expenseChange < 0 ? 'var(--green-light)' : 'var(--red-light)' }}>
            {expenseChange < 0 ? <TrendingDown size={20} color="var(--green)" /> : <TrendingUp size={20} color="var(--red)" />}
          </div>
          <h4>Monthly Expense Change</h4>
          {expenseChange !== null ? (
            <>
              <div className="insight-value" style={{ color: expenseChange < 0 ? 'var(--green)' : 'var(--red)' }}>
                {expenseChange > 0 ? '+' : ''}{expenseChange}%
              </div>
              <div className="insight-sub">
                vs last month ({formatCurrency(prevSummary.expenses)})
              </div>
            </>
          ) : (
            <div className="insight-sub">Not enough data</div>
          )}
        </div>

        <div className="insight-card">
          <div className="insight-icon" style={{ background: 'var(--blue-light)' }}>
            <Target size={20} color="var(--blue)" />
          </div>
          <h4>Avg Monthly Expenses</h4>
          <div className="insight-value">{formatCurrency(avgMonthlyExpense)}</div>
          <div className="insight-sub">Based on last 6 months</div>
          {curSummary.expenses > avgMonthlyExpense && (
            <div style={{ marginTop: 8, padding: '6px 10px', background: 'var(--red-light)', borderRadius: 6, fontSize: 12, color: 'var(--red)' }}>
              ⚠️ {formatCurrency(curSummary.expenses - avgMonthlyExpense)} above average this month
            </div>
          )}
        </div>
      </div>

      {/* Monthly Comparison */}
      <div className="chart-card" style={{ marginBottom: 24 }}>
        <div className="chart-header">
          <div>
            <h3>6-Month Comparison</h3>
            <p>Income vs Expenses trend</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthly} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Bar dataKey="income" name="Income" fill="var(--green)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="var(--red)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="balance" name="Net" fill="var(--accent)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Breakdown */}
      <div className="chart-card">
        <div className="chart-header">
          <div><h3>All-Time Category Breakdown</h3><p>Total spending by category</p></div>
        </div>
        {allCatBreakdown.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={allCatBreakdown} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <YAxis type="category" dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                axisLine={false} tickLine={false} width={110}
                tickFormatter={name => `${CATEGORY_EMOJI[name] || ''} ${name}`} />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Bar dataKey="value" name="Amount" radius={[0, 4, 4, 0]}>
                {allCatBreakdown.map(entry => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || 'var(--accent)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="empty-state"><p>No expense data</p></div>
        )}
      </div>
    </div>
  );
}

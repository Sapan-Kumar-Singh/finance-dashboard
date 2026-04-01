import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getSummary, getMonthlyData, getCategoryBreakdown,
  getCurrentMonthTransactions, formatCurrency, formatDate
} from '../../utils/finance';
import { CATEGORY_COLORS } from '../../data/transactions';

const CATEGORY_EMOJI = {
  'Food & Dining': '🍜', 'Transport': '🚗', 'Shopping': '🛍️',
  'Entertainment': '🎬', 'Healthcare': '💊', 'Utilities': '⚡',
  'Salary': '💼', 'Freelance': '💻', 'Investment': '📈', 'Rent': '🏠',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: '10px 14px',
        boxShadow: 'var(--shadow-lg)',
        fontSize: 12,
      }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color, marginBottom: 3 }}>
            {p.name}: {formatCurrency(p.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { state } = useApp();
  const allTx = state.transactions;
  const curMonth = getCurrentMonthTransactions(allTx);
  const summary = getSummary(allTx);
  const curSummary = getSummary(curMonth);
  const monthly = getMonthlyData(allTx, 6);
  const catBreakdown = getCategoryBreakdown(curMonth).slice(0, 6);
  const recent = [...allTx].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card balance">
          <div className="summary-card-label">Total Balance</div>
          <div className="summary-card-amount">{formatCurrency(summary.balance)}</div>
          <div className="summary-card-sub">
            <Wallet size={13} /> All time
          </div>
          <div className="summary-card-icon"><Wallet size={22} color="var(--accent)" /></div>
        </div>
        <div className="summary-card income">
          <div className="summary-card-label">Total Income</div>
          <div className="summary-card-amount">{formatCurrency(summary.income)}</div>
          <div className="summary-card-sub">
            <TrendingUp size={13} /> This month: {formatCurrency(curSummary.income)}
          </div>
          <div className="summary-card-icon"><TrendingUp size={22} color="var(--green)" /></div>
        </div>
        <div className="summary-card expense">
          <div className="summary-card-label">Total Expenses</div>
          <div className="summary-card-amount">{formatCurrency(summary.expenses)}</div>
          <div className="summary-card-sub">
            <TrendingDown size={13} /> This month: {formatCurrency(curSummary.expenses)}
          </div>
          <div className="summary-card-icon"><TrendingDown size={22} color="var(--red)" /></div>
        </div>
      </div>

      {/* Charts */}
      <div className="chart-grid">
        {/* Balance Trend */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>Monthly Overview</h3>
              <p>Income vs Expenses — last 6 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthly} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={v => `₹${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="var(--green)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="var(--red)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>Spending</h3>
              <p>By category this month</p>
            </div>
          </div>
          {catBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={catBreakdown}
                  cx="50%" cy="50%"
                  innerRadius={55} outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {catBreakdown.map(entry => (
                    <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#888'} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state" style={{ padding: 40 }}>
              <p>No expenses this month</p>
            </div>
          )}
        </div>
      </div>

      {/* Balance area chart */}
      <div className="chart-card" style={{ marginBottom: 24 }}>
        <div className="chart-header">
          <div>
            <h3>Balance Trend</h3>
            <p>Net balance over the past 6 months</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={monthly}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="balance" name="Balance"
              stroke="var(--accent)" strokeWidth={2} fill="url(#balGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Transactions */}
      <div className="chart-card">
        <div className="chart-header">
          <div><h3>Recent Activity</h3><p>Last 6 transactions</p></div>
        </div>
        {recent.map(tx => (
          <div key={tx.id} className="recent-tx-item">
            <div className="recent-tx-icon" style={{ background: tx.type === 'income' ? 'var(--green-light)' : 'var(--accent-light)' }}>
              {CATEGORY_EMOJI[tx.category] || '💳'}
            </div>
            <div className="recent-tx-info">
              <div className="recent-tx-desc">{tx.description}</div>
              <div className="recent-tx-date">{tx.category} · {formatDate(tx.date)}</div>
            </div>
            <div className={`recent-tx-amount ${tx.type}`}>
              {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

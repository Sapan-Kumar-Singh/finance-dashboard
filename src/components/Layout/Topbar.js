import React from 'react';
import { Menu, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { format } from 'date-fns';

const TAB_LABELS = {
  dashboard: { title: 'Dashboard', sub: 'Your financial overview' },
  transactions: { title: 'Transactions', sub: 'All your transactions' },
  insights: { title: 'Insights', sub: 'Patterns & analytics' },
};

export default function Topbar({ onMenuClick }) {
  const { state } = useApp();
  const { title, sub } = TAB_LABELS[state.activeTab] || TAB_LABELS.dashboard;

  const handleExport = () => {
    const csv = [
      ['Date', 'Description', 'Category', 'Type', 'Amount'],
      ...state.transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]),
    ].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${format(new Date(), 'yyyyMMdd')}.csv`;
    a.click();
  };

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="mobile-menu-btn" onClick={onMenuClick}>
          <Menu size={20} />
        </button>
        <div className="topbar-left">
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
      </div>

      <div className="topbar-right">
        <span className={`role-badge ${state.role}`}>
          {state.role === 'admin' ? '⚡' : '👁'} {state.role}
        </span>
        <button className="export-btn" onClick={handleExport} title="Export CSV">
          <Download size={14} />
          Export
        </button>
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, CATEGORY_COLORS } from '../../data/transactions';
import { getFilteredTransactions, formatCurrency, formatDate } from '../../utils/finance';
import TransactionModal from './TransactionModal';

const PAGE_SIZE = 10;

const CATEGORY_EMOJI = {
  'Food & Dining': '🍜', 'Transport': '🚗', 'Shopping': '🛍️',
  'Entertainment': '🎬', 'Healthcare': '💊', 'Utilities': '⚡',
  'Salary': '💼', 'Freelance': '💻', 'Investment': '📈', 'Rent': '🏠',
};

export default function Transactions() {
  const { state, dispatch } = useApp();
  const [modal, setModal] = useState(null); // null | 'add' | tx object
  const [page, setPage] = useState(1);
  const [confirm, setConfirm] = useState(null);

  const filtered = getFilteredTransactions(state.transactions, state.filters);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const setFilter = (key, value) => {
    dispatch({ type: 'SET_FILTER', payload: { [key]: value } });
    setPage(1);
  };

  const handleSort = (col) => {
    const cur = state.filters.sortBy;
    const map = {
      date: cur === 'date_desc' ? 'date_asc' : 'date_desc',
      amount: cur === 'amount_desc' ? 'amount_asc' : 'amount_desc',
    };
    if (map[col]) setFilter('sortBy', map[col]);
  };

  const SortIcon = ({ col }) => {
    const s = state.filters.sortBy;
    if (s === `${col}_desc`) return <ChevronDown size={12} />;
    if (s === `${col}_asc`) return <ChevronUp size={12} />;
    return null;
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    setConfirm(null);
  };

  const isAdmin = state.role === 'admin';

  return (
    <div>
      <div className="transactions-header">
        <h3 className="section-heading">All Transactions</h3>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {filtered.length} records
          </span>
          {isAdmin && (
            <button className="btn btn-primary" onClick={() => setModal('add')}>
              <Plus size={15} /> Add New
            </button>
          )}
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <Search />
          <input
            placeholder="Search transactions..."
            value={state.filters.search}
            onChange={e => setFilter('search', e.target.value)}
          />
        </div>
        <select className="filter-select" value={state.filters.type} onChange={e => setFilter('type', e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="filter-select" value={state.filters.category} onChange={e => setFilter('category', e.target.value)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={state.filters.sortBy} onChange={e => setFilter('sortBy', e.target.value)}>
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
          <option value="amount_desc">Highest Amount</option>
          <option value="amount_asc">Lowest Amount</option>
        </select>
      </div>

      <div className="table-wrap">
        {paginated.length === 0 ? (
          <div className="empty-state">
            <Search size={40} />
            <h4>No transactions found</h4>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          <table className="transactions-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('date')} style={{ cursor: 'pointer' }}>
                  Date <SortIcon col="date" />
                </th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th onClick={() => handleSort('amount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                  Amount <SortIcon col="amount" />
                </th>
                {isAdmin && <th style={{ textAlign: 'right' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.map(tx => (
                <tr key={tx.id}>
                  <td data-label="Date"><span className="tx-date">{formatDate(tx.date)}</span></td>
                  <td data-label="Description"><span className="tx-desc">{tx.description}</span></td>
                  <td data-label="Category">
                    <span className="category-badge">
                      {CATEGORY_EMOJI[tx.category]} {tx.category}
                    </span>
                  </td>
                  <td data-label="Type">
                    <span className={`type-badge ${tx.type}`}>{tx.type}</span>
                  </td>
                  <td data-label="Amount">
                    <span className={`tx-amount ${tx.type}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      <div className="action-btns">
                        <button className="action-btn edit" onClick={() => setModal(tx)} title="Edit">
                          <Edit2 size={13} />
                        </button>
                        <button className="action-btn delete" onClick={() => setConfirm(tx.id)} title="Delete">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <span className="pagination-info">
              Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="pagination-controls">
              <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>
                  {p}
                </button>
              ))}
              <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          </div>
        )}
      </div>

      {modal && (
        <TransactionModal
          tx={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
        />
      )}

      {confirm && (
        <div className="modal-overlay" onClick={() => setConfirm(null)}>
          <div className="modal" style={{ maxWidth: 360 }} onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">Delete Transaction?</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>This action cannot be undone.</p>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDelete(confirm)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, X, Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar({ isOpen, onClose }) {
  const { state, dispatch } = useApp();

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <h2>Fin<span>io</span></h2>
          <p>Finance Dashboard</p>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item ${state.activeTab === id ? 'active' : ''}`}
              onClick={() => { dispatch({ type: 'SET_TAB', payload: id }); onClose(); }}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="role-selector">
            <label>Role</label>
            <select
              className="role-select"
              value={state.role}
              onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
            >
              <option value="viewer">👁 Viewer</option>
              <option value="admin">⚡ Admin</option>
            </select>
          </div>

          <button
            className="nav-item"
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            style={{ marginTop: 4 }}
          >
            {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
            {state.darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </aside>
    </>
  );
}

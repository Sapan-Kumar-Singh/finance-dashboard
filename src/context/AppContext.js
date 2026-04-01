import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { transactions as initialData } from '../data/transactions';

const AppContext = createContext();

const STORAGE_KEY = 'finance_dashboard_data';

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
};

const saveToStorage = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      transactions: state.transactions,
      role: state.role,
      darkMode: state.darkMode,
    }));
  } catch {}
};

const initialState = () => {
  const saved = loadFromStorage();
  return {
    transactions: saved?.transactions || initialData,
    role: saved?.role || 'viewer',
    darkMode: saved?.darkMode ?? false,
    filters: {
      search: '',
      type: 'all',
      category: 'all',
      sortBy: 'date_desc',
    },
    activeTab: 'dashboard',
  };
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_TAB':
      return { ...state, activeTab: action.payload };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [{ ...action.payload, id: Date.now() }, ...state.transactions],
      };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'RESET_DATA':
      return { ...state, transactions: initialData };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

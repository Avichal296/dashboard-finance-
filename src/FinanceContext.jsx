// FinanceContext.jsx
// Central Context Provider for the Finance Dashboard
// Manages: User Role (Admin/Viewer), Transactions, Filters, Theme

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from "react";
import {
  mockTransactions,
  computeSummary,
  getCategoryBreakdown,
  getMonthlyTrend,
  ALL_CATEGORIES,
  ALL_TYPES,
} from "./mockData";

// ─── Context Creation ─────────────────────────────────────────────────────────
const FinanceContext = createContext(null);

// ─── Provider Component ───────────────────────────────────────────────────────
export function FinanceProvider({ children }) {
  // ── Role State ──────────────────────────────────────────────────────────────
  // "admin"  → can add, edit, delete transactions
  // "viewer" → read-only access
  const [role, setRole] = useState("admin");

  const toggleRole = useCallback(() => {
    setRole((prev) => (prev === "admin" ? "viewer" : "admin"));
  }, []);

  const isAdmin = role === "admin";

  // ── Transactions State ──────────────────────────────────────────────────────
  const [transactions, setTransactions] = useState(mockTransactions);

  // Add a new transaction (Admin only)
  const addTransaction = useCallback(
    (newTxn) => {
      if (!isAdmin) return;
      const id = `txn_${Date.now()}`;
      setTransactions((prev) => [{ ...newTxn, id }, ...prev]);
    },
    [isAdmin]
  );

  // Edit an existing transaction (Admin only)
  const editTransaction = useCallback(
    (id, updatedFields) => {
      if (!isAdmin) return;
      setTransactions((prev) =>
        prev.map((txn) => (txn.id === id ? { ...txn, ...updatedFields } : txn))
      );
    },
    [isAdmin]
  );

  // Delete a transaction (Admin only)
  const deleteTransaction = useCallback(
    (id) => {
      if (!isAdmin) return;
      setTransactions((prev) => prev.filter((txn) => txn.id !== id));
    },
    [isAdmin]
  );

  // ── Filter & Search State ───────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [sortConfig, setSortConfig] = useState({
    key: "date",       // "date" | "amount" | "title"
    direction: "desc", // "asc" | "desc"
  });

  const handleSort = useCallback((key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  }, []);

  // ── Derived / Filtered Transactions ────────────────────────────────────────
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((t) => t.category === selectedCategory);
    }

    // Type filter
    if (selectedType !== "All") {
      result = result.filter((t) => t.type === selectedType);
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === "amount") {
        aVal = Math.abs(a.amount);
        bVal = Math.abs(b.amount);
      }

      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, searchQuery, selectedCategory, selectedType, sortConfig]);

  // ── Summary Stats (memoized) ────────────────────────────────────────────────
  const summary = useMemo(() => computeSummary(transactions), [transactions]);

  // ── Chart Data (memoized) ───────────────────────────────────────────────────
  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(transactions),
    [transactions]
  );

  const monthlyTrend = useMemo(() => getMonthlyTrend(transactions), [transactions]);

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("finflow-theme") === "light"
      ? "light"
      : "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("finflow-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // ── UI State ────────────────────────────────────────────────────────────────
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null); // txn object or null

  const openAddModal = () => isAdmin && setIsAddModalOpen(true);
  const closeAddModal = () => setIsAddModalOpen(false);

  const openEditModal = (txn) => isAdmin && setEditingTransaction(txn);
  const closeEditModal = () => setEditingTransaction(null);

  // ── Context Value ───────────────────────────────────────────────────────────
  const value = {
    // Role
    role,
    isAdmin,
    toggleRole,

    // Transactions (raw)
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,

    // Filters & Search
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedType,
    setSelectedType,
    sortConfig,
    handleSort,
    ALL_CATEGORIES,
    ALL_TYPES,

    // Filtered/Sorted result (use this in the Table)
    filteredTransactions,

    // Derived data
    summary,           // { totalIncome, totalExpense, balance }
    categoryBreakdown, // [{ name, value }, ...]  → for Pie chart
    monthlyTrend,      // [{ month, income, expense }, ...]  → for Line/Area chart

    // Theme
    theme,
    toggleTheme,

    // Modal UI state
    isAddModalOpen,
    openAddModal,
    closeAddModal,
    editingTransaction,
    openEditModal,
    closeEditModal,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- hook paired with provider in this module
export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) {
    throw new Error("useFinance must be used inside <FinanceProvider>");
  }
  return ctx;
}

export default FinanceContext;

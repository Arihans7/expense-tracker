import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export default function App() {
  const [expenses, setExpenses] = useState([]);

  async function fetchExpenses() {
    try {
      const res = await axios.get(`${API_BASE}/expenses`);
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="container py-4">
      {/* App Title */}
      <h1 className="mb-4">Expense Tracker</h1>

      {/* ✅ Card for Add Expense Form */}
      <div className="card p-4 mb-4 shadow-sm">
        <AddExpenseForm onAdded={fetchExpenses} />
      </div>

      {/* ✅ Card for Summary */}
      <div className="card p-4 mb-4 shadow-sm">
        <Summary expenses={expenses} />
      </div>

      {/* ✅ Card for Expense List */}
      <div className="card p-4 mb-4 shadow-sm">
        <ExpenseList expenses={expenses} onDeleted={fetchExpenses} />
      </div>
    </div>
  );
}

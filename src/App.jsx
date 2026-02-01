import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';
import { LayoutDashboard } from 'lucide-react';

function App() {
  // Initialize Expenses from LocalStorage
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  // Initialize Budget from LocalStorage
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('budget');
    return saved ? JSON.parse(saved) : 2000;
  });

  const [editingExpense, setEditingExpense] = useState(null);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  // Handlers
  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const updateExpense = (updatedExpense) => {
    setExpenses(expenses.map(e => e.id === updatedExpense.id ? updatedExpense : e));
    setEditingExpense(null);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const startEdit = (expense) => {
    setEditingExpense(expense);
    // Scroll to top for better UX on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Navbar */}
      <nav className="bg-indigo-600 text-white p-4 shadow-lg mb-8">
        <div className="max-w-5xl mx-auto flex items-center gap-2">
          <LayoutDashboard />
          <h1 className="text-xl font-bold tracking-wide">ExpenseTracker Pro</h1>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4">
        {/* Summary & Charts */}
        <ExpenseSummary 
          expenses={expenses} 
          budget={budget} 
          setBudget={setBudget} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-1">
            <ExpenseForm 
              onAddExpense={addExpense} 
              editingExpense={editingExpense}
              onUpdateExpense={updateExpense}
              onCancelEdit={() => setEditingExpense(null)}
            />
          </div>

          {/* Right Column: List */}
          <div className="lg:col-span-2">
            <ExpenseList 
              expenses={expenses} 
              onDelete={deleteExpense} 
              onEdit={startEdit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import { Trash2, Edit2, Calendar, Filter } from 'lucide-react';

export default function ExpenseList({ expenses, onDelete, onEdit }) {
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', ...new Set(expenses.map(e => e.category))];

  const filteredExpenses = filterCategory === 'All' 
    ? expenses 
    : expenses.filter(e => e.category === filterCategory);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header & Filter */}
      <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h3 className="text-lg font-bold text-gray-800">Transaction History</h3>
        
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />
          <select 
            className="p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-gray-50">
        {filteredExpenses.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            No expenses found.
          </div>
        ) : (
          filteredExpenses.map((expense) => (
            <div key={expense.id} className="p-4 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg shrink-0">
                  {expense.category.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{expense.description}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="px-2 py-0.5 bg-gray-100 rounded-full">{expense.category}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {formatDate(expense.date)}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                <p className="font-bold text-gray-800 text-lg">
                  ${expense.amount.toFixed(2)}
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onEdit(expense)}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => onDelete(expense.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
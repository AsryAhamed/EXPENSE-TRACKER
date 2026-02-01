import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Wallet, TrendingDown, AlertCircle } from 'lucide-react';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#64748b'];

export default function ExpenseSummary({ expenses, budget, setBudget }) {
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remaining = budget - totalExpenses;
  
  // Prepare data for Chart
  const categoryData = expenses.reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  const formatMoney = (amount) => `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      {/* Stats Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Expenses */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 text-indigo-600 mb-2">
            <div className="p-2 bg-indigo-50 rounded-lg"><TrendingDown size={24} /></div>
            <h3 className="font-medium text-gray-600">Total Spent</h3>
          </div>
          <p className="text-2xl font-bold text-gray-800">{formatMoney(totalExpenses)}</p>
        </div>

        {/* Budget Setting */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
           <div className="flex items-center gap-3 text-emerald-600 mb-2">
            <div className="p-2 bg-emerald-50 rounded-lg"><Wallet size={24} /></div>
            <h3 className="font-medium text-gray-600">Monthly Budget</h3>
          </div>
          <input 
            type="number" 
            value={budget} 
            onChange={(e) => setBudget(Number(e.target.value))}
            className="text-2xl font-bold text-gray-800 w-full border-b-2 border-dashed border-gray-200 focus:border-emerald-500 outline-none bg-transparent"
          />
        </div>

        {/* Remaining */}
        <div className={`p-5 rounded-xl shadow-sm border flex flex-col justify-between ${remaining < 0 ? 'bg-red-50 border-red-100' : 'bg-white border-gray-100'}`}>
           <div className={`flex items-center gap-3 mb-2 ${remaining < 0 ? 'text-red-600' : 'text-blue-600'}`}>
            <div className={`p-2 rounded-lg ${remaining < 0 ? 'bg-red-100' : 'bg-blue-50'}`}><AlertCircle size={24} /></div>
            <h3 className="font-medium text-gray-600">Remaining</h3>
          </div>
          <p className={`text-2xl font-bold ${remaining < 0 ? 'text-red-600' : 'text-gray-800'}`}>
            {formatMoney(remaining)}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[250px]">
        <h3 className="text-sm font-semibold text-gray-500 w-full text-left mb-2">Spending by Category</h3>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatMoney(value)} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 text-sm">No data to display</p>
        )}
      </div>
    </div>
  );
}
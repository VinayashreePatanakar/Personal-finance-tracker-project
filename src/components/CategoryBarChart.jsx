import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LabelList
} from 'recharts';

// Custom tooltip for detailed breakdown
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const spent = payload.find(p => p.dataKey === 'Spent')?.value || 0;
    const remaining = payload.find(p => p.dataKey === 'Remaining')?.value || 0;
    const budget = spent + remaining;
    const percentUsed = ((spent / budget) * 100).toFixed(1);

    return (
      <div style={{ background: '#fff', border: '1px solid #ccc', padding: '8px' }}>
        <strong>{label}</strong>
        <p>💵 Budget: ${budget.toFixed(2)}</p>
        <p>🧾 Spent: ${spent.toFixed(2)}</p>
        <p>💙 Remaining: ${remaining.toFixed(2)}</p>
        <p>📊 Used: {percentUsed}%</p>
      </div>
    );
  }
  return null;
};

function CategoryBarChart({ transactions = [], categoryBudgets = {} }) {

    console.log('🧾 transactions:', transactions);
    console.log('📦 categoryBudgets:', categoryBudgets);


  const categories = Object.keys(categoryBudgets || {});
  if (!categories.length) return <p>No category budget data available.</p>;

  const chartData = categories.map(category => {
    const spent = transactions
      .filter(t => t.category === category && t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const budget = categoryBudgets[category] || 0;
    const remaining = Math.max(budget - spent, 0);
    const percentUsed = budget > 0 ? ((spent / budget) * 100).toFixed(1) : 0;

    return {
      category,
      Spent: spent,
      Remaining: remaining,
      PercentUsed: `${percentUsed}%`,
    };
  });

  if (chartData.every(data => data.Spent === 0 && data.Budget === 0)) {
    return <p>No data to display in chart.</p>;
  }

  return (
    <div>
      <h3>📊 Spending Breakdown by Category</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Spent" stackId="a" fill="#e74c3c">
            <LabelList dataKey="PercentUsed" position="top" />
          </Bar>
          <Bar dataKey="Remaining" stackId="a" fill="#3498db" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default CategoryBarChart;

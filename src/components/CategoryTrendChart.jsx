import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import dayjs from 'dayjs';

function CategoryTrendChart({ transactions, category }) {
  // Group by month
  const grouped = {};

  transactions
    .filter(t => t.category === category && t.amount < 0)
    .forEach(t => {
      const month = dayjs(t.date).format('YYYY-MM');
      grouped[month] = (grouped[month] || 0) + Math.abs(t.amount);
    });

  const data = Object.entries(grouped).map(([month, total]) => ({
    month,
    Spent: total,
  }));

  return (
    <div style={{ marginTop: '40px' }}>
      <h3>📈 Spending Trend - {category}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Spent" stroke="#e67e22" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CategoryTrendChart;

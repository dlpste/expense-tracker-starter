import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';

const SUNSET_COLORS = [
  '#ea580c', // Terracotta
  '#d97706', // Amber
  '#16a34a', // Green
  '#0284c7', // Sky
  '#7c3aed', // Violet
  '#db2777', // Pink
  '#0d9488', // Teal
];

function SpendingChart({ transactions }) {
  const data = useMemo(() => {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');

    const categoryTotals = expenseTransactions.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return Object.keys(categoryTotals).map(category => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      amount: categoryTotals[category]
    }));
  }, [transactions]);

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="no-data">No expense transactions recorded yet.</p>
      ) : (
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
              <XAxis dataKey="name" stroke="#78716c" fontSize={12} tickLine={false} />
              <YAxis stroke="#78716c" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(value) => [`$${value}`, 'Amount']}
                contentStyle={{
                  background: '#ffffff',
                  border: '1px solid #e7e5e4',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: '#1c1917',
                  boxShadow: '0 4px 12px -2px rgb(28 25 23 / 0.08)'
                }}
                itemStyle={{ color: '#1c1917' }}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={SUNSET_COLORS[index % SUNSET_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default SpendingChart;

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';

const CATEGORY_COLORS = [
  '#2a78d6', // blue
  '#eb6834', // orange
  '#1baf7a', // aqua
  '#eda100', // yellow
  '#e87ba4', // magenta
  '#008300', // green
  '#6250d6', // violet
  '#e34948', // red
];

function SpendingChart({ transactions }) {
  // Filter for expenses and aggregate by category
  const expenseTransactions = transactions.filter(t => t.type === 'expense');

  const categoryTotals = expenseTransactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {});

  const data = Object.keys(categoryTotals).map(category => ({
    name: category,
    amount: categoryTotals[category]
  }));

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="no-data">No expense transactions recorded yet.</p>
      ) : (
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
              <XAxis dataKey="name" stroke="#898781" fontSize={12} tickLine={false} />
              <YAxis stroke="#898781" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(value) => [`$${value}`, 'Amount']}
                contentStyle={{ background: '#fcfcfb', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px' }}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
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

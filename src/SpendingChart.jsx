import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';

const SUNSET_COLORS = [
  '#f43f5e', // Coral / Rose
  '#fbbf24', // Amber
  '#34d399', // Mint
  '#38bdf8', // Sky
  '#a78bfa', // Violet
  '#fb7185', // Bright Pink
  '#2dd4bf', // Teal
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
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(value) => [`$${value}`, 'Amount']}
                contentStyle={{
                  background: '#111827',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: '#f8fafc',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)'
                }}
                itemStyle={{ color: '#f8fafc' }}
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

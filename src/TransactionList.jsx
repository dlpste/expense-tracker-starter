const CATEGORY_COLORS = {
  food: '#f59e0b',
  housing: '#10b981',
  utilities: '#3b82f6',
  transport: '#8b5cf6',
  entertainment: '#ec4899',
  salary: '#059669',
  other: '#64748b'
};

const CategoryBadge = ({ category }) => (
  <span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[category] + '20', color: CATEGORY_COLORS[category] }}>
    {category}
  </span>
);

function TransactionList({
  filteredTransactions,
  filterType,
  setFilterType,
  filterCategory,
  setFilterCategory,
  categories,
  onDelete
}) {
  return (
    <div className="transactions">
      <h2>Recent Transactions</h2>
      <div className="filters">
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className="amount-column">Amount</th>
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.description}</td>
                <td><CategoryBadge category={t.category} /></td>
                <td className="amount-column {t.type === 'income' ? 'income-cell' : 'expense-cell'}">
                  <span className={t.type === "income" ? "income-amount" : "expense-amount"}>
                    {t.type === "income" ? "+" : "-"}${t.amount}
                  </span>
                </td>
                <td className="actions-column">
                  <button className="delete-btn" onClick={() => onDelete(t.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTransactions.length === 0 && (
        <div className="no-transactions">
          <p>No transactions found for the selected filters.</p>
        </div>
      )}
    </div>
  );
}

export default TransactionList;
function CategoryBudget({ transactions, categoryBudgets, onUpdate }) {
  const categories = Object.keys(categoryBudgets);

  const getTotalSpent = (cat) => {
    return transactions
      .filter(t => t.category === cat && t.amount < 0)
      .reduce((acc, t) => acc + t.amount, 0);
  };

  return (
    <div className="budget-category">
      <h3>Budgets by Category</h3>
      {categories.map((cat) => {
        const spent = Math.abs(getTotalSpent(cat));
        const budget = categoryBudgets[cat];
        const remaining = budget - spent;
        const overBudget = spent > budget;

        return (
          <div key={cat} className="category-box">
            <h4>{cat}</h4>
            <input
              type="number"
              placeholder="Set budget"
              value={budget}
              onChange={(e) => onUpdate(cat, parseFloat(e.target.value) || 0)}
            />
            {budget > 0 && (
              <p className={overBudget ? 'over-budget' : 'under-budget'}>
                {overBudget
                  ? `⚠️ Over budget by $${(spent - budget).toFixed(2)}`
                  : `✅ Remaining: $${remaining.toFixed(2)}`}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default CategoryBudget;

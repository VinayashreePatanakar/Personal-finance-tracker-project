function BudgetAlert({ transactions, budget, onChange }) {
  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const remaining = budget + totalExpenses;

  const overBudget = Math.abs(totalExpenses) > budget;

  return (
    <div className="budget-container">
      <h4>Set Monthly Budget</h4>
      <input
        type="number"
        placeholder="Enter your budget"
        value={budget}
        onChange={onChange}
      />
      {budget > 0 && (
        <p className={overBudget ? 'over-budget' : 'under-budget'}>
          {overBudget
            ? `⚠️ You are over budget by $${Math.abs(remaining).toFixed(2)}!`
            : `✅ Budget left: $${remaining.toFixed(2)}`}
        </p>
      )}
    </div>
  );
}

export default BudgetAlert;

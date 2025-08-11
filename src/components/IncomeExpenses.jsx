function IncomeExpenses({ transactions }) {
  const amounts = transactions.map((t) => t.amount);
  const income = amounts.filter((a) => a > 0).reduce((a, b) => a + b, 0).toFixed(2);
  const expense = Math.abs(amounts.filter((a) => a < 0).reduce((a, b) => a + b, 0)).toFixed(2);

  return (
    <div className="inc-exp-container">
      <div className="total-amount">
        <h4>Income</h4>
        <p className="money plus">+${income}</p>
      </div>
      <div className="total-amount">
        <h4>Expense</h4>
        <p className="money minus">-${expense}</p>
      </div>
    </div>
  );
}
export default IncomeExpenses;

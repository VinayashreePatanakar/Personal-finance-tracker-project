function TransactionList({ transactions, onDelete }) {
  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? 'minus' : 'plus'}>
            {t.text} <span>${Math.abs(t.amount)}</span>
            <button className="delete-btn" onClick={() => onDelete(t.id)}>x</button>
          </li>
        ))}
      </ul>
    </>
  );
}
export default TransactionList;

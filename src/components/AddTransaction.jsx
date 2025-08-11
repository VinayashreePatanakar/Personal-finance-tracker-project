import { useState } from 'react';

function AddTransaction({ onAdd }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // default: today

// Add to the form
<div className="form-control">
  <label>Date</label>
  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
</div>


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount || !category) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount,
      category,
      date,
    };

    onAdd(newTransaction);
    setText('');
    setAmount('');
    setCategory('');
  };

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label>Text</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter description..." />
        </div>
        <div className="form-control">
          <label>Amount <br />
          (positive = income, negative = expense)</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount..." />
        </div>
        <div className="form-control">
  <label>Category</label>
  <select value={category} onChange={(e) => setCategory(e.target.value)}>
    <option value="">-- Select Category --</option>
    <option value="Food">Food</option>
    <option value="Rent">Rent</option>
    <option value="Shopping">Shopping</option>
    <option value="Utilities">Utilities</option>
    <option value="Other">Other</option>
  </select>
</div>

        <button className="btn">Add Transaction</button>
      </form>
    </>
  );
}
export default AddTransaction;


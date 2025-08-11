import React, { useState, useEffect } from 'react';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpenses';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import BudgetAlert from './components/BudgetAlert';
import CategoryBudget from './components/CategoryBudget';
import CategoryBarChart from './components/CategoryBarChart';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


function App() {
  const [transactions, setTransactions] = useState(() => {
    const localData = localStorage.getItem('transactions');
    return localData ? JSON.parse(localData) : [];
  });

  const [budget, setBudget] = useState(() => {
  const localBudget = localStorage.getItem('budget');
  return localBudget ? parseFloat(localBudget) : 0;
});

const [selectedMonth, setSelectedMonth] = useState(() => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`; // e.g. 2025-07
});

const handleMonthChange = (e) => {
  setSelectedMonth(e.target.value);
};

const filteredTransactions = transactions.filter(t => t.date?.startsWith(selectedMonth));


  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
  localStorage.setItem('budget', budget);
}, [budget]);


  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const handleBudgetChange = (e) => {
  const value = parseFloat(e.target.value);
  setBudget(isNaN(value) ? 0 : value);
};


//tore Per-Category Budgets

const [categoryBudgets, setCategoryBudgets] = useState(() => {
  const local = localStorage.getItem('categoryBudgets');
  return local ? JSON.parse(local) : {
  Food: 200,
  Rent: 800,
  Shopping: 300,
  Utilities: 150,
  Other: 0,
  };
});

useEffect(() => {
  localStorage.setItem('categoryBudgets', JSON.stringify(categoryBudgets));
}, [categoryBudgets]);

const updateCategoryBudget = (category, value) => {
  setCategoryBudgets(prev => ({
    ...prev,
    [category]: value
  }));
};

const exportCSV = (data) => {
  const headers = ['Date', 'Description', 'Amount', 'Category'];
  const rows = data.map(t =>
    [t.date, t.text, t.amount, t.category]
  );

  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'transactions.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


  return (
    
    <div className="container layout-container">
      
      <div className="left-side">
        <AddTransaction onAdd={addTransaction} />
        <Balance transactions={transactions} />
      <IncomeExpenses transactions={transactions} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
      
        {/* <BudgetAlert
        transactions={transactions}
        budget={budget}
        onChange={handleBudgetChange}
      /> */}
    {/* <CategoryBudget
  transactions={transactions}
  categoryBudgets={categoryBudgets}
  onUpdate={updateCategoryBudget}
/> */}

      {/* <TransactionList transactions={filteredTransactions} />
      <Balance transactions={filteredTransactions} /> */}
      </div>
      <div className="right-side">
      {/* 🖼 Wrap everything you want to include in the PDF */}
  <div id="pdf-export">
    {/* <Balance transactions={filteredTransactions} />
    <IncomeExpenses transactions={filteredTransactions} />
    <TransactionList transactions={filteredTransactions} onDelete={deleteTransaction} /> */}
    <CategoryBudget
      transactions={filteredTransactions}
      categoryBudgets={categoryBudgets}
      onUpdate={updateCategoryBudget}
    />
    <label><br></br>📅 Filter by Month:</label>
<input type="month" value={selectedMonth} onChange={handleMonthChange} />
    <CategoryBarChart
      transactions={filteredTransactions}
      categoryBudgets={categoryBudgets}
    />
  </div>

  {/* 📄 PDF Export Button */}
  <button onClick={() => exportCSV(filteredTransactions)}>📥 Export CSV</button>

      </div>

 
    </div>
    
  );
 
}

export default App;

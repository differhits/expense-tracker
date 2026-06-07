import { useState, useEffect } from "react";
import "./App.css";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCard from "./components/SummaryCard";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(
      expenses.filter((expense) => expense.id !== id)
    );
  };

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      expense.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
  <div className="main-layout">
    
    {/* LEFT SIDE */}
    <div className="left">
      <h1>💰 Expense Tracker</h1>

      <ExpenseForm addExpense={addExpense} />

      <SummaryCard total={total} count={expenses.length} />

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter category={category} setCategory={setCategory} />

      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
      />
    </div>

    {/* RIGHT SIDE CHART */}
    <div className="right">
      <h2>📊 Expense Analytics</h2>
      <ExpenseChart expenses={expenses} />
    </div>

  </div>
);
}

export default App;
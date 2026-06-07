function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div>
      <h3>{expense.title}</h3>
      <p>{expense.amount}</p>
      <button onClick={() => deleteExpense(expense.id)}>
        Delete
      </button>
    </div>
  );
}

export default ExpenseItem;
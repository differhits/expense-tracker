function SummaryCard({ total, count }) {
  return (
    <div className="summary-container">
      <div className="card">
        <h3>Total Expense</h3>
        <p>₹{total}</p>
      </div>

      <div className="card">
        <h3>Total Entries</h3>
        <p>{count}</p>
      </div>
    </div>
  );
}

export default SummaryCard;
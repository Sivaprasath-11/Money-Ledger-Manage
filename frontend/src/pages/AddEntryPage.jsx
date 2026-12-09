import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { createTransaction } from "../api/ledgerApi";
import "../css/pages.css";

export default function AddEntryPage() {
  const navigate = useNavigate();
  const [txType, setTxType] = useState("Expense");
  const [category, setCategory] = useState("Needs");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await createTransaction({
      tx_type: txType,
      category: txType === "Income" ? "Income" : category,
      title: title.trim(),
      amount: Number(amount),
      date_label: "Today",
    });
    navigate("/entries");
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <h1 className="sl-page-title">Add Money Entry</h1>
        <form onSubmit={handleSubmit} className="beach-card sl-form">
          <div className="sl-toggle-grid">
            <button type="button" onClick={() => setTxType("Expense")} className={`sl-toggle-btn ${txType === "Expense" ? "active" : ""}`}>
              Expense / Save
            </button>
            <button type="button" onClick={() => setTxType("Income")} className={`sl-toggle-btn ${txType === "Income" ? "active" : ""}`}>
              Income (+)
            </button>
          </div>
          {txType === "Expense" && (
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="sl-select">
              <option value="Needs">Needs </option>
              <option value="Wants">Wants </option>
              <option value="Savings">Savings </option>
            </select>
          )}
          <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Description" className="sl-input" />
          <input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} required placeholder="Amount (₹)" className="sl-input" />
          <button type="submit" className="sl-btn-primary" style={{ justifyContent: "center" }}>Save Entry</button>
        </form>
      </div>
    </Layout>
  );
}

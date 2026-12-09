import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { getTransactionById, updateTransaction } from "../api/ledgerApi";
import "../css/pages.css";

export default function EditEntryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Needs");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    getTransactionById(id).then((d) => {
      setTitle(d.title);
      setCategory(d.category);
      setAmount(d.amount);
    });
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    await updateTransaction(id, {
      tx_type: category === "Income" ? "Income" : "Expense",
      category,
      title,
      amount: Number(amount),
      date_label: "Updated",
    });
    navigate("/entries");
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <h1 className="sl-page-title">Edit Entry</h1>
        <form onSubmit={handleSubmit} className="beach-card sl-form">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="sl-select">
            <option value="Income">Income</option>
            <option value="Needs">Needs</option>
            <option value="Wants">Wants</option>
            <option value="Savings">Savings</option>
          </select>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required className="sl-input" />
          <input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} required className="sl-input" />
          <button type="submit" className="sl-btn-primary" style={{ justifyContent: "center" }}>Update Entry</button>
        </form>
      </div>
    </Layout>
  );
}

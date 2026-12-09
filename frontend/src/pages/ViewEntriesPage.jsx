import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { getTransactions } from "../api/ledgerApi";
import "../css/pages.css";
import "../css/ledger.css";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");

export default function ViewEntriesPage() {
  const [entries, setEntries] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getTransactions(filter).then(setEntries).catch(() => {});
  }, [filter]);

  return (
    <Layout>
      <div className="sl-page">
        <div className="sl-page-head">
          <h1 className="sl-page-title">All Money Entries</h1>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="sl-select" style={{ width: "auto" }}>
            <option value="all">All Categories</option>
            <option value="Income">Income</option>
            <option value="Needs">Needs</option>
            <option value="Wants">Wants</option>
            <option value="Savings">Savings</option>
          </select>
        </div>
        <div className="beach-card sl-tx-list">
          {entries.map((t) => (
            <div key={t.id} className="sl-tx-row">
              <div>
                <Link to={`/entries/${t.id}`}><strong>{t.title}</strong></Link>
                <p className="sl-tx-meta">{t.category} • {t.date_label}</p>
              </div>
              <div className="sl-tx-actions">
                <span className="sl-tx-amount">{t.category === "Income" ? "+" : "-"}₹{fmt(t.amount)}</span>
                <Link to={`/entries/${t.id}/edit`} className="sl-link-edit">Edit</Link>
                <Link to={`/entries/${t.id}/delete`} className="sl-link-del">Delete</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

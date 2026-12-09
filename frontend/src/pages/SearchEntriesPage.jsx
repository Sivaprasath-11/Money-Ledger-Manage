import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { getTransactions } from "../api/ledgerApi";
import "../css/pages.css";
import "../css/ledger.css";

export default function SearchEntriesPage() {
  const [query, setQuery] = useState("");
  const [all, setAll] = useState([]);

  useEffect(() => {
    getTransactions().then(setAll).catch(() => {});
  }, []);

  const matches = all.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase()) || t.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Layout>
      <div className="sl-page sl-page-md">
        <h1 className="sl-page-title">Search Entries</h1>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by description or category..." className="sl-input" style={{ marginBottom: "16px", borderRadius: "9999px" }} />
        <div className="beach-card sl-tx-list">
          {matches.map((t) => (
            <Link key={t.id} to={`/entries/${t.id}`} className="sl-tx-row">
              <span><strong>{t.title}</strong> ({t.category})</span>
              <span className="sl-tx-amount">₹{Number(t.amount).toLocaleString("en-IN")}</span>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}

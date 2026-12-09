import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { getTransactionById } from "../api/ledgerApi";
import "../css/pages.css";

export default function EntryDetailsPage() {
  const { id } = useParams();
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    getTransactionById(id).then(setEntry).catch(() => {});
  }, [id]);

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <div className="beach-card sl-form">
          <h1 className="sl-page-title">{entry ? entry.title : "Loading..."}</h1>
          {entry && (
            <>
              <p>Category: <strong>{entry.category}</strong></p>
              <p style={{ fontSize: "26px", fontWeight: 800, color: "#4e342e", margin: 0 }}>
                ₹{Number(entry.amount).toLocaleString("en-IN")}
              </p>
              <p className="sl-tx-meta">Date: {entry.date_label}</p>
              <div style={{ display: "flex", gap: "10px", paddingTop: "8px" }}>
                <Link to={`/entries/${id}/edit`} className="sl-btn-primary" style={{ padding: "8px 16px", fontSize: "12px" }}>Edit Entry</Link>
                <Link to={`/entries/${id}/delete`} className="sl-btn-cancel" style={{ color: "#b91c1c" }}>Delete</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

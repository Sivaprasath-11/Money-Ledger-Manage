import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { getTransactionById, deleteTransaction } from "../api/ledgerApi";
import "../css/pages.css";

export default function DeleteEntryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    getTransactionById(id).then(setEntry).catch(() => {});
  }, [id]);

  async function handleConfirm() {
    await deleteTransaction(id);
    navigate("/entries");
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <div className="beach-card sl-form">
          <h1 className="sl-page-title" style={{ color: "#991b1b" }}>Delete Entry?</h1>
          <p>Are you sure you want to remove <strong>{entry?.title}</strong>?</p>
          <div style={{ display: "flex", gap: "10px" }}>
            <button type="button" onClick={handleConfirm} className="sl-btn-danger">Yes, Delete</button>
            <button type="button" onClick={() => navigate("/entries")} className="sl-btn-cancel">Cancel</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { deleteGoal } from "../api/ledgerApi";
import "../css/pages.css";

export default function DeleteGoalPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  async function handleDelete() {
    await deleteGoal(id);
    navigate("/goals");
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <div className="beach-card sl-form">
          <h1 className="sl-page-title" style={{ color: "#991b1b" }}>Delete Goal?</h1>
          <p>This will remove the savings goal from SQLite3.</p>
          <div style={{ display: "flex", gap: "10px" }}>
            <button type="button" onClick={handleDelete} className="sl-btn-danger">Yes, Delete</button>
            <button type="button" onClick={() => navigate("/goals")} className="sl-btn-cancel">Cancel</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

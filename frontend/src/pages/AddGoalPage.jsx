import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { createGoal } from "../api/ledgerApi";
import "../css/pages.css";

export default function AddGoalPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await createGoal({ name: name.trim(), saved: 0, target: Number(target) || 10000 });
    navigate("/goals");
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <h1 className="sl-page-title">New Savings Goal</h1>
        <form onSubmit={handleSubmit} className="beach-card sl-form">
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Goal Name" className="sl-input" />
          <input type="number" min="500" value={target} onChange={(e) => setTarget(e.target.value)} required placeholder="Target Amount (₹)" className="sl-input" />
          <button type="submit" className="sl-btn-primary" style={{ justifyContent: "center" }}>Create Goal</button>
        </form>
      </div>
    </Layout>
  );
}

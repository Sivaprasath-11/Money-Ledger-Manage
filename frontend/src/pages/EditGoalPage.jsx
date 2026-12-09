import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { getGoalById, updateGoal } from "../api/ledgerApi";
import "../css/pages.css";

export default function EditGoalPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");
  const [target, setTarget] = useState("");

  useEffect(() => {
    getGoalById(id)
      .then((g) => {
        setName(g.name);
        setSaved(g.saved);
        setTarget(g.target);
      })
      .catch(() => {});
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    await updateGoal(id, {
      name: name.trim(),
      saved: Number(saved) || 0,
      target: Number(target) || 10000,
    });
    navigate("/goals");
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <h1 className="sl-page-title">Edit Savings Goal</h1>
        <form onSubmit={handleSubmit} className="beach-card sl-form">
          <input
            value={name}onChange={(e) => setName(e.target.value)} required placeholder="Goal Name" className="sl-input" />
          <input
            type="number"min="0"value={saved} onChange={(e) => setSaved(e.target.value)}required placeholder="Saved Amount (₹) " className="sl-input" />
          <input
            type="number" min="500"value={target} onChange={(e) => setTarget(e.target.value)} require placeholder="Target Amount (₹)"className="sl-input"/>
          <button type="submit" className="sl-btn-primary" style={{ justifyContent: "center" }}>
            Update Goal
          </button>
        </form>
      </div>
    </Layout>
  );
}

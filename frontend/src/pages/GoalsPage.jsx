import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { getGoals, boostGoal } from "../api/ledgerApi";
import "../css/pages.css";
import "../css/dashboard.css";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");

export default function GoalsPage() {
  const [goals, setGoals] = useState([]);

  async function load() {
    setGoals(await getGoals());
  }

  useEffect(() => {
    load().catch(() => {});
  }, []);

  async function handleBoost(id) {
    await boostGoal(id, 1000);
    await load();
  }

  return (
    <Layout>
      <div className="sl-page">
        <div className="sl-page-head">
          <h1 className="sl-page-title">Savings Goals</h1>
          <Link
            to="/goals/add"
            className="sl-btn-primary"
            style={{ padding: "8px 16px", fontSize: "12px" }}
          >
            + New Goal
          </Link>
        </div>

        <div className="sl-grid-3">
          {goals.map((g) => {
            const target = Number(g.target);
            const pct =
              target > 0
                ? Math.min(100, Math.round((Number(g.saved) / target) * 100))
                : 0;

            return (
              <div key={g.id} className="beach-card sl-form">
                <div className="sl-balance-top">
                  <strong>{g.name}</strong>
                  <span className="sl-pill-soft">{pct}%</span>
                </div>
                <p className="sl-tx-meta">
                  ₹{fmt(g.saved)} / ₹{fmt(g.target)}
                </p>
                <div className="sl-progress-track">
                  <div className="sl-progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button type="button" onClick={() => handleBoost(g.id)} className="sl-toggle-btn active" style={{ flex: 1 }} > + ₹1,000</button>
                  <Link to={`/goals/${g.id}/edit`} className="sl-btn-cancel">Edit</Link>
                  <Link to={`/goals/${g.id}/delete`}className="sl-btn-cancel" style={{ color: "#b91c1c" }}> Delete </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

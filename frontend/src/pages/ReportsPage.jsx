import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getSummary } from "../api/ledgerApi";
import "../css/pages.css";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");

export default function ReportsPage() {
  const [summary, setSummary] = useState({ income: 0, needs: 0, wants: 0, savings: 0 });

  useEffect(() => {
    getSummary().then(setSummary).catch(() => {});
  }, []);

  return (
    <Layout>
      <div className="sl-page">
        <h1 className="sl-page-title">Monthly Money Summary</h1>
        <div className="sl-grid-4">
          {[
            ["Income", summary.income],
            ["Needs ", summary.needs],
            ["Wants ", summary.wants],
            ["Savings ", summary.savings],
          ].map(([label, val]) => (
            <div key={label} className="beach-card sl-form">
              <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#5b4d47" }}>{label}</span>
              <strong style={{ fontSize: "24px", color: "#4e342e" }}>₹{fmt(val)}</strong>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

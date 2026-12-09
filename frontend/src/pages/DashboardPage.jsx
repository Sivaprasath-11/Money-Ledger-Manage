import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PiggyBank, Sliders, IndianRupee } from "lucide-react";
import Layout from "../components/Layout";
import { getSummary, getGoals, getTransactions } from "../api/ledgerApi";
import "../css/dashboard.css";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");

export default function DashboardPage() {
  const [summary, setSummary] = useState({
    income: 0, needs: 0, wants: 0, savings: 0, spent: 0, balance: 0,
    pct_needs: 0, pct_wants: 0, pct_savings: 0,
  });
  const [goals, setGoals] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    Promise.all([getSummary(), getGoals(), getTransactions()])
      .then(([s, g, t]) => {
        setSummary(s);
        setGoals(g);
        setTransactions(t);
      })
      .catch(() => {});
  }, []);

  return (
    <Layout>
      <section className="sl-hero">
        <div className="sl-hero-inner">
          <div className="sl-breadcrumb">
            <span>Personal Finance</span>
            <span>&rsaquo;</span>
            <span>Process</span>
            <span>&rsaquo;</span>
            <strong>MoneyLedger Manage-</strong>
          </div>

          <div className="sl-hero-grid">
            <div>
              <h1 className="sl-hero-title">Money Ledger Manage</h1>
              <p className="sl-hero-desc">
                Manage Today Money, Simplify Your Spending, Strength Your Savings, Grow Your Wealth and Secure Tomorrow Future.
              </p>
              <div className="sl-hero-actions">
                <Link to="/add-entry" className="sl-btn-primary">
                  Start Money Process <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="beach-card sl-balance-card">
              <div className="sl-balance-top">
                <span className="sl-balance-label">Available Balance</span>
                <span className="sl-pill-soft">This Month</span>
              </div>
              <p className="sl-balance-amount">₹{fmt(summary.balance)}</p>
              <div className="sl-balance-grid">
                <div className="sl-mini-stat">
                  <p>Income</p>
                  <strong>₹{fmt(summary.income)}</strong>
                </div>
                <div className="sl-mini-stat">
                  <p>Spent</p>
                  <strong style={{ color: "#b45309" }}>₹{fmt(summary.spent)}</strong>
                </div>
                <div className="sl-mini-stat">
                  <p>Saved</p>
                  <strong style={{ color: "#6d4c41" }}>₹{fmt(summary.savings)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-split-section">
        <h2 className="sl-split-heading"> Money Strategy</h2>
        <div>
          <p className="sl-split-text">
            Plan your income, prioritize essential expenses, manage personal spending, and build better savings habits for a secure financial future.
          </p>
          <div className="sl-steps-grid">
            {[
              ["1", "Add Income", "Salary or Freelance", "/add-entry"],
              ["2", "Track Needs ", "Rent & Bills", "/entries"],
              ["3", "Limit Wants ", "Food & Shopping", "/entries"],
              ["4", "Grow Savings ", "Investment & Financial Security", "/goals"],
            ].map(([num, title, sub, to]) => (
              <Link key={num} to={to} className="sl-step-item">
                <span className="sl-step-num">{num}</span>
                <div>
                  <p className="sl-step-title">{title}</p>
                  <p className="sl-step-sub">{sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="sl-dash-cards">
        <div className="beach-card">
          <div className="sl-card-header">
            <span className="sl-card-header-title">
              <Sliders size={16} /> Process
            </span>
            <Link to="/entries" className="sl-card-header-link">Update</Link>
          </div>
          <div className="sl-card-body">
            {[
              ["Needs ", summary.pct_needs, 100, ""],
              ["Wants ", summary.pct_wants, 100, "wants"],
              ["Savings ", summary.pct_savings, 100, "savings"],
            ].map(([label, pct, cap, cls]) => (
              <div key={label} className="sl-progress-row">
                <div className="sl-progress-label">
                  <span>{label}</span>
                  <span>{pct}%</span>
                </div>
                <div className="sl-progress-track">
                  <div
                    className={`sl-progress-fill ${cls}`}
                    style={{ width: `${Math.min(100, (pct / cap) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="beach-card">
          <div className="sl-card-header">
            <span className="sl-card-header-title">
              <PiggyBank size={16} /> Savings Snapshot
            </span>
            <Link to="/goals" className="sl-card-header-link">All Goals</Link>
          </div>
          <div className="sl-card-body">
            {goals.slice(0, 2).map((g) => {
              const target = Number(g.target);
              const pct = target > 0 ? Math.min(100, Math.round((Number(g.saved) / target) * 100)) : 0;
              return (
                <Link
                  key={g.id}
                  to={`/goals/${g.id}/edit`}
                  className="sl-progress-row"
                  style={{ display: "block", cursor: "pointer" }}
                >
                  <div className="sl-progress-label">
                    <span>{g.name}</span>
                    <span>₹{fmt(g.saved)} / ₹{fmt(g.target)}</span>
                  </div>
                  <div className="sl-progress-track">
                    <div className="sl-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="beach-card">
          <div className="sl-card-header">
            <span className="sl-card-header-title">
              <IndianRupee size={16} /> Recent Entries
            </span>
            <Link to="/entries" className="sl-card-header-link">View All</Link>
          </div>
          <div className="sl-card-body">
            {transactions.slice(0, 3).map((t) => (
              <Link key={t.id} to={`/entries/${t.id}`} className="sl-recent-row">
                <div>
                  <strong>{t.title}</strong>
                  <p className="sl-tx-meta">{t.category} • {t.date_label}</p>
                </div>
                <span className="sl-tx-amount">
                  {t.category === "Income" ? "+" : "-"}₹{fmt(t.amount)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

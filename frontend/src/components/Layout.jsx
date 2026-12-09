import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, Menu } from "lucide-react";
import "../css/layout.css";

function WalletLogoIcon({ size = 54, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 19L23 6L29 11L20 20H12V19Z" fill={color} />
      <path d="M23 19L34 5L41 11L32 20H23V19Z" fill={color} />
      <path d="M35 20L47 7L57 17L54 20H35Z" fill={color} />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 22C8.68629 22 6 24.6863 6 28V52C6 55.3137 8.68629 58 12 58H50C53.3137 58 56 55.3137 56 52V46H45C43.3431 46 42 44.6569 42 43V37C42 35.3431 43.3431 34 45 34H56V28C56 24.6863 53.3137 22 50 22H12ZM45 36C44.4477 36 44 36.4477 44 37V43C44 43.5523 44.4477 44 45 44H59V36H45ZM50.5 42C51.8807 42 53 40.8807 53 39.5C53 38.1193 51.8807 37 50.5 37C49.1193 37 48 38.1193 48 39.5C48 40.8807 49.1193 42 50.5 42Z"
        fill={color}
      />
    </svg>
  );
}

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const mainLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/add-entry", label: "Add Entry" },
    { to: "/entries", label: "Entries" },
    { to: "/goals", label: "Savings Goals" },
    { to: "/reports", label: "Reports" },
  ];

  const subLinks = [
    { to: "/dashboard", label: "Overview" },
    { to: "/entries", label: "Money Process" },
    { to: "/reports", label: "Monthly Reports" },
  ];

  return (
    <div className="sl-app">
      <div className="sl-topbar">
        <div className="sl-topbar-inner">
          <span>INR (₹)</span>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </div>
      </div>

      <header className="sl-header">
        <div className="sl-header-inner">
          <div className="sl-header-left">
            <NavLink to="/" className="sl-brand">
              <span className="sl-brand-icon">
                <WalletLogoIcon size={54} color="#4e342e" />
              </span>
              <span className="sl-brand-title">MoneyLedger</span>
            </NavLink>
            <nav className="sl-nav">
              {mainLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} className={({ isActive }) => `sl-nav-link ${isActive ? "active" : ""}`}>
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="sl-header-actions">
            <NavLink to="/search" className="sl-nav-link" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
              <Search size={15} /> Search
            </NavLink>
            <button type="button" onClick={() => navigate("/add-entry")} className="sl-btn-add">
              + Add Entry
            </button>
            <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="sl-menu-btn" aria-label="Toggle menu">
              <Menu size={22} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="sl-mobile-menu">
            {mainLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `sl-mobile-link ${isActive ? "active" : ""}`}>
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <div className="sl-subnav-wrap">
        <div className="sl-subnav">
          <span className="sl-subnav-title">MoneyLedger Workspace:-</span>
          {subLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sl-subnav-link ${isActive ? "active" : ""}`}>
              {label}
            </NavLink>
          ))}
        </div>
      </div>

      <main className="sl-main">{children}</main>

      <footer className="sl-footer">
        <div className="sl-footer-inner">
          <div className="sl-footer-brand">
            <WalletLogoIcon size={46} color="#d7b899" />
            <span>MoneyLedger — Easy Personal Money Management</span>
          </div>
          <p>&copy;  MoneyLedger. Calm Finance for Everyday Life.</p>
        </div>
      </footer>
    </div>
  );
}

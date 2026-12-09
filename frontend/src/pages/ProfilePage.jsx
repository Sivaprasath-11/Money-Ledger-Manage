import { useState } from "react";
import Layout from "../components/Layout";
import "../css/pages.css";

const DEFAULT_PROFILE = {
  name: "",
  email: "",
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("moneyledger_profile");
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem("moneyledger_profile", JSON.stringify(profile));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <h1 className="sl-page-title">Personal Profile</h1>
        <form onSubmit={handleSubmit} className="beach-card sl-form">
          <div className="sl-field">
            <label htmlFor="profile-name" className="sl-label">
              Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              required
              placeholder="Your Name"
              className="sl-input"
            />
          </div>

          <div className="sl-field">
            <label htmlFor="profile-email" className="sl-label">
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              required
              placeholder="you@example.com"
              className="sl-input"
            />
          </div>

          <button
            type="submit"
            className="sl-btn-primary"
            style={{ alignSelf: "flex-start" }}
          >
            Save Profile
          </button>

          {savedNotice && <p className="sl-saved-msg">Profile saved.</p>}
        </form>
      </div>
    </Layout>
  );
}

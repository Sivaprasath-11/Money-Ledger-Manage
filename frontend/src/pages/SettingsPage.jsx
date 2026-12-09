import { useState } from "react";
import Layout from "../components/Layout";
import "../css/pages.css";

const DEFAULT_SETTINGS = {
  emailNotifications: true,
  smsNotifications: true,
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("sandledger_settings");
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  function toggleSetting(key) {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleSave(e) {
    e.preventDefault();
    localStorage.setItem("sandledger_settings", JSON.stringify(settings));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  }

  return (
    <Layout>
      <div className="sl-page sl-page-sm">
        <h1 className="sl-page-title">Settings</h1>
        <form onSubmit={handleSave} className="beach-card sl-form">
          <div className="sl-setting-row">
            <span className="sl-setting-label">Email Notifications</span>
            <label className="sl-switch">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => toggleSetting("emailNotifications")}
              />
              <span className="sl-switch-slider" />
            </label>
          </div>

          <div className="sl-setting-row">
            <span className="sl-setting-label">SMS Notifications</span>
            <label className="sl-switch">
              <input
                type="checkbox"
                checked={settings.smsNotifications}
                onChange={() => toggleSetting("smsNotifications")}
              />
              <span className="sl-switch-slider" />
            </label>
          </div>

          <button
            type="submit"
            className="sl-btn-primary"
            style={{ alignSelf: "flex-start" }}
          >
            Save Settings
          </button>

          {savedNotice && <p className="sl-saved-msg">Settings saved.</p>}
        </form>
      </div>
    </Layout>
  );
}

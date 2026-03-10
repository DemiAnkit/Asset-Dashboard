"use client";

import { useState } from "react";

type AccountPageProps = {
  showToast: (message: string, type?: "success" | "error") => void;
};

export default function AccountPage({ showToast }: AccountPageProps) {
  const [notifications, setNotifications] = useState({
    priceAlerts: true,
    portfolioUpdates: true,
    marketNews: false,
    emailDigest: true,
  });

  const [security, setSecurity] = useState({
    twoFactorEnabled: false,
    loginAlerts: true,
  });

  const [displayCurrency, setDisplayCurrency] = useState("USD");
  const [displayUnit, setDisplayUnit] = useState("oz");

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
    showToast("Notification settings updated!", "success");
  };

  const handleSecurityChange = (key: keyof typeof security) => {
    setSecurity({ ...security, [key]: !security[key] });
    showToast("Security settings updated!", "success");
  };

  const handleCurrencyChange = (currency: string) => {
    setDisplayCurrency(currency);
    showToast(`Currency changed to ${currency}`, "success");
  };

  const handleUnitChange = (unit: string) => {
    setDisplayUnit(unit);
    showToast(`Weight unit changed to ${unit}`, "success");
  };

  const handleChangePassword = () => {
    showToast("Password change link sent to email!", "success");
  };

  const handleExportData = () => {
    showToast("Data export started. You'll receive an email when ready.", "success");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      showToast("Account deletion requested. Please check your email to confirm.", "error");
    }
  };

  return (
    <section className="content-section">
      {/* Preferences */}
      <div className="panel">
        <h3>Display Preferences</h3>
        <div className="settings-section">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Display Currency</h4>
              <p>Choose your preferred currency for displaying values</p>
            </div>
            <select 
              className="form-select" 
              value={displayCurrency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Weight Unit</h4>
              <p>Choose your preferred unit for weight display</p>
            </div>
            <select 
              className="form-select" 
              value={displayUnit}
              onChange={(e) => handleUnitChange(e.target.value)}
            >
              <option value="oz">Ounces (oz)</option>
              <option value="g">Grams (g)</option>
              <option value="kg">Kilograms (kg)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="panel">
        <h3>Notifications</h3>
        <div className="settings-section">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Price Alerts</h4>
              <p>Get notified when prices hit your targets</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={notifications.priceAlerts}
                onChange={() => handleNotificationChange("priceAlerts")}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Portfolio Updates</h4>
              <p>Weekly summary of your portfolio performance</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={notifications.portfolioUpdates}
                onChange={() => handleNotificationChange("portfolioUpdates")}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Market News</h4>
              <p>Stay updated with precious metals news</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={notifications.marketNews}
                onChange={() => handleNotificationChange("marketNews")}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Email Digest</h4>
              <p>Receive daily/weekly email summaries</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={notifications.emailDigest}
                onChange={() => handleNotificationChange("emailDigest")}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="panel">
        <h3>Security</h3>
        <div className="settings-section">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Two-Factor Authentication</h4>
              <p>Add an extra layer of security to your account</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={security.twoFactorEnabled}
                onChange={() => handleSecurityChange("twoFactorEnabled")}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Login Alerts</h4>
              <p>Get notified of new device logins</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={security.loginAlerts}
                onChange={() => handleSecurityChange("loginAlerts")}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Change Password</h4>
              <p>Update your account password</p>
            </div>
            <button className="btn btn-secondary" onClick={handleChangePassword}>
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="panel">
        <h3>Data Management</h3>
        <div className="settings-section">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Export Your Data</h4>
              <p>Download all your portfolio data</p>
            </div>
            <button className="btn btn-secondary" onClick={handleExportData}>
              Export Data
            </button>
          </div>

          <div className="setting-item danger">
            <div className="setting-info">
              <h4>Delete Account</h4>
              <p>Permanently delete your account and all data</p>
            </div>
            <button className="btn btn-danger" onClick={handleDeleteAccount}>
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

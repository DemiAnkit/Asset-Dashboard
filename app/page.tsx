"use client";

import { useState, useEffect, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Toast from "@/components/Toast";
import AssetTrackingPage from "@/components/pages/AssetTrackingPage";
import DashboardPageContent from "@/components/pages/DashboardPage";
import ProfilePage from "@/components/pages/ProfilePage";
import AccountPage from "@/components/pages/AccountPage";
import AdminPage from "@/components/pages/AdminPage";
import { useMetalPrices } from "@/utils/metalPrices";
import { Section, UserRole, ToastType } from "@/types";

export default function DashboardPage() {
  // Navigation state
  const [activeSection, setActiveSection] = useState<Section>("assets");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // User state
  const [currentUser] = useState({
    name: "Admin User",
    email: "admin@goldtracker.com",
    role: "admin" as UserRole,
  });

  // Price state from API
  const { prices, isLoading, error, lastUpdated, isUsingRealData, refetch } = useMetalPrices({
    refreshInterval: 30,
    autoRefresh: true
  });

  const goldPrice = prices.gold;
  const silverPrice = prices.silver;
  const platinumPrice = prices.platinum;
  const goldChange = prices.goldChange;

  // Toast state
  const [toast, setToast] = useState<ToastType>({ show: false, message: "", type: "success" });

  // Show toast notification
  const showToast = useCallback((message: string, type: "success" | "error" = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  }, []);

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Show API error as toast
  useEffect(() => {
    if (error) {
      showToast(error, "error");
    }
  }, [error, showToast]);

  const handleLogout = () => {
    showToast("Logged out!");
  };

  const handleRefreshPrices = () => {
    refetch();
    showToast("Refreshing prices...", "success");
  };

  return (
    <div className="app-container">
      {/* Mobile Menu Toggle */}
      <button
        className="mobile-menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <span className="hamburger"></span>
      </button>

      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="main-content">
        <Header activeSection={activeSection} currentTime={currentTime} />

        {/* Asset Tracking Section */}
        {activeSection === "assets" && (
          <AssetTrackingPage
            goldPrice={goldPrice}
            silverPrice={silverPrice}
            platinumPrice={platinumPrice}
            showToast={showToast}
          />
        )}

        {/* Dashboard Section */}
        {activeSection === "dashboard" && (
          <DashboardPageContent
            goldPrice={goldPrice}
            silverPrice={silverPrice}
            platinumPrice={platinumPrice}
            prices={prices}
          />
        )}

        {/* Real-time Prices Section */}
        {activeSection === "realtime" && (
          <section className="content-section">
            <div className="panel">
              <div className="panel-header">
                <h2>Real-time Prices</h2>
                <div className="price-header-actions">
                  {lastUpdated && (
                    <span className="last-updated">
                      Updated: {lastUpdated.toLocaleTimeString()}
                    </span>
                  )}
                  <button 
                    className="btn btn-secondary" 
                    onClick={handleRefreshPrices}
                    disabled={isLoading}
                  >
                    {isLoading ? "Loading..." : "Refresh"}
                  </button>
                </div>
              </div>
              
              <div className="realtime-prices-grid">
                <div className="price-card gold">
                  <div className="price-card-header">
                    <span className="metal-symbol">XAU</span>
                    <span className="metal-name">Gold</span>
                  </div>
                  <div className="price-card-value">${goldPrice.toFixed(2)}</div>
                  <div className={`price-card-change ${goldChange >= 0 ? "positive" : "negative"}`}>
                    {goldChange >= 0 ? "▲" : "▼"} {Math.abs(goldChange).toFixed(2)}%
                  </div>
                </div>

                <div className="price-card silver">
                  <div className="price-card-header">
                    <span className="metal-symbol">XAG</span>
                    <span className="metal-name">Silver</span>
                  </div>
                  <div className="price-card-value">${silverPrice.toFixed(2)}</div>
                  <div className={`price-card-change ${prices.silverChange >= 0 ? "positive" : "negative"}`}>
                    {prices.silverChange >= 0 ? "▲" : "▼"} {Math.abs(prices.silverChange).toFixed(2)}%
                  </div>
                </div>

                <div className="price-card platinum">
                  <div className="price-card-header">
                    <span className="metal-symbol">XPT</span>
                    <span className="metal-name">Platinum</span>
                  </div>
                  <div className="price-card-value">${platinumPrice.toFixed(2)}</div>
                  <div className={`price-card-change ${prices.platinumChange >= 0 ? "positive" : "negative"}`}>
                    {prices.platinumChange >= 0 ? "▲" : "▼"} {Math.abs(prices.platinumChange).toFixed(2)}%
                  </div>
                </div>
              </div>

              {!isUsingRealData && (
                <div className="api-warning">
                  <p>⚠️ Using simulated prices (real-time API unavailable)</p>
                  <p>Get a free API key at metalpriceapi.com for real prices</p>
                </div>
              )}

              {isUsingRealData && (
                <div className="api-success">
                  <p>✓ Live prices from market data</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Profile Section */}
        {activeSection === "profile" && (
          <ProfilePage currentUser={currentUser} showToast={showToast} />
        )}

        {/* Account Settings Section */}
        {activeSection === "account" && (
          <AccountPage showToast={showToast} />
        )}

        {/* Admin Console Section */}
        {activeSection === "admin" && currentUser.role === "admin" && (
          <AdminPage showToast={showToast} />
        )}
      </main>

      <Toast toast={toast} />
    </div>
  );
}

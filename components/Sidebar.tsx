"use client";

import { Section, UserRole } from "@/types";

type SidebarProps = {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  currentUser: { name: string; email: string; role: UserRole };
  onLogout: () => void;
};

export default function Sidebar({
  activeSection,
  setActiveSection,
  sidebarOpen,
  setSidebarOpen,
  currentUser,
  onLogout,
}: SidebarProps) {
  const handleNavClick = (section: Section) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Left Navigation Sidebar */}
      <nav className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">GoldTracker</span>
          </div>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className="user-info">
            <span className="user-name">{currentUser.name}</span>
            <span className="user-role">{currentUser.role}</span>
          </div>
        </div>

        <ul className="nav-menu">
          <li
            className={`nav-item ${activeSection === "dashboard" ? "active" : ""}`}
            onClick={() => handleNavClick("dashboard")}
          >
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </li>
          <li
            className={`nav-item ${activeSection === "realtime" ? "active" : ""}`}
            onClick={() => handleNavClick("realtime")}
          >
            <span className="nav-icon">⚡</span>
            <span>Real-time Prices</span>
          </li>
          <li
            className={`nav-item ${activeSection === "assets" ? "active" : ""}`}
            onClick={() => handleNavClick("assets")}
          >
            <span className="nav-icon">💰</span>
            <span>Asset Tracking</span>
          </li>
          <li
            className={`nav-item ${activeSection === "profile" ? "active" : ""}`}
            onClick={() => handleNavClick("profile")}
          >
            <span className="nav-icon">👤</span>
            <span>Profile</span>
          </li>
          <li
            className={`nav-item ${activeSection === "account" ? "active" : ""}`}
            onClick={() => handleNavClick("account")}
          >
            <span className="nav-icon">⚙️</span>
            <span>Account Settings</span>
          </li>
          {currentUser.role === "admin" && (
            <li
              className={`nav-item ${activeSection === "admin" ? "active" : ""}`}
              onClick={() => handleNavClick("admin")}
            >
              <span className="nav-icon">🛡️</span>
              <span>Admin Console</span>
            </li>
          )}
        </ul>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </>
  );
}

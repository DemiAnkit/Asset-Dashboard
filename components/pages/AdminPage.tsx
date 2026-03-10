"use client";

import { useState } from "react";
import { User, UserRole } from "@/types";

type AdminPageProps = {
  showToast: (message: string, type?: "success" | "error") => void;
};

export default function AdminPage({ showToast }: AdminPageProps) {
  const [users] = useState<User[]>([
    { id: "1", name: "Admin User", email: "admin@goldtracker.com", role: "admin", status: "active" },
    { id: "2", name: "John Smith", email: "john@example.com", role: "user", status: "active" },
    { id: "3", name: "Jane Doe", email: "jane@example.com", role: "user", status: "inactive" },
    { id: "4", name: "Bob Wilson", email: "bob@example.com", role: "user", status: "active" },
  ]);

  const [activeTab, setActiveTab] = useState<"users" | "system" | "logs">("users");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUserAction = (userId: string, action: "activate" | "deactivate" | "delete") => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;

    if (action === "delete") {
      if (confirm(`Are you sure you want to delete ${user.name}?`)) {
        showToast(`User ${user.name} has been deleted`, "success");
      }
    } else if (action === "activate") {
      showToast(`User ${user.name} has been activated`, "success");
    } else {
      showToast(`User ${user.name} has been deactivated`, "success");
    }
  };

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      showToast(`Role changed to ${newRole} for ${user.name}`, "success");
    }
  };

  const systemStats = {
    totalUsers: users.length,
    activeUsers: users.filter((u) => u.status === "active").length,
    totalAssets: 15,
    systemUptime: "99.9%",
    lastBackup: "2 hours ago",
  };

  return (
    <section className="content-section">
      {/* Admin Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          User Management
        </button>
        <button
          className={`tab-btn ${activeTab === "system" ? "active" : ""}`}
          onClick={() => setActiveTab("system")}
        >
          System Stats
        </button>
        <button
          className={`tab-btn ${activeTab === "logs" ? "active" : ""}`}
          onClick={() => setActiveTab("logs")}
        >
          Activity Logs
        </button>
      </div>

      {/* Users Tab */}
      {activeTab === "users" && (
        <div className="panel">
          <div className="panel-header">
            <h3>User Management</h3>
            <input
              type="text"
              className="search-input"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      className="role-select"
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                    >
                      <option value="admin">Admin</option>
                      <option value="user">User</option>
                    </select>
                  </td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {user.status === "inactive" ? (
                        <button
                          className="btn btn-small btn-success"
                          onClick={() => handleUserAction(user.id, "activate")}
                        >
                          Activate
                        </button>
                      ) : (
                        <button
                          className="btn btn-small btn-warning"
                          onClick={() => handleUserAction(user.id, "deactivate")}
                        >
                          Deactivate
                        </button>
                      )}
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => handleUserAction(user.id, "delete")}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <p className="empty-message">No users found matching your search.</p>
          )}
        </div>
      )}

      {/* System Stats Tab */}
      {activeTab === "system" && (
        <div className="admin-system">
          <div className="stats-grid">
            <div className="panel stat-card">
              <h4>Total Users</h4>
              <div className="stat-number">{systemStats.totalUsers}</div>
            </div>
            <div className="panel stat-card">
              <h4>Active Users</h4>
              <div className="stat-number">{systemStats.activeUsers}</div>
            </div>
            <div className="panel stat-card">
              <h4>Total Assets</h4>
              <div className="stat-number">{systemStats.totalAssets}</div>
            </div>
            <div className="panel stat-card">
              <h4>System Uptime</h4>
              <div className="stat-number">{systemStats.systemUptime}</div>
            </div>
          </div>

          <div className="panel">
            <h3>System Health</h3>
            <div className="health-items">
              <div className="health-item">
                <span className="health-label">API Server</span>
                <span className="health-status healthy">Healthy</span>
              </div>
              <div className="health-item">
                <span className="health-label">Database</span>
                <span className="health-status healthy">Healthy</span>
              </div>
              <div className="health-item">
                <span className="health-label">Cache</span>
                <span className="health-status healthy">Healthy</span>
              </div>
              <div className="health-item">
                <span className="health-label">CDN</span>
                <span className="health-status warning">Warning</span>
              </div>
            </div>
          </div>

          <div className="panel">
            <h3>Backup Status</h3>
            <div className="backup-info">
              <p>Last Backup: <strong>{systemStats.lastBackup}</strong></p>
              <button className="btn btn-primary" onClick={() => showToast("Backup started!", "success")}>
                Trigger Backup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Activity Logs Tab */}
      {activeTab === "logs" && (
        <div className="panel">
          <div className="panel-header">
            <h3>Activity Logs</h3>
            <button className="btn btn-secondary" onClick={() => showToast("Logs exported!", "success")}>
              Export Logs
            </button>
          </div>

          <div className="logs-container">
            <div className="log-entry">
              <span className="log-time">2024-01-15 10:30:45</span>
              <span className="log-level info">INFO</span>
              <span className="log-message">User John Smith logged in successfully</span>
            </div>
            <div className="log-entry">
              <span className="log-time">2024-01-15 10:25:12</span>
              <span className="log-level warning">WARN</span>
              <span className="log-message">Failed login attempt for user jane@example.com</span>
            </div>
            <div className="log-entry">
              <span className="log-time">2024-01-15 10:15:00</span>
              <span className="log-level info">INFO</span>
              <span className="log-message">Admin User updated portfolio: Added Gold Bar</span>
            </div>
            <div className="log-entry">
              <span className="log-time">2024-01-15 09:45:30</span>
              <span className="log-level error">ERROR</span>
              <span className="log-message">API rate limit exceeded for IP 192.168.1.1</span>
            </div>
            <div className="log-entry">
              <span className="log-time">2024-01-15 09:30:00</span>
              <span className="log-level info">INFO</span>
              <span className="log-message">System backup completed successfully</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

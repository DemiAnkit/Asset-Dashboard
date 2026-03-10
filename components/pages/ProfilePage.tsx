"use client";

import { useState } from "react";
import { ProfileData } from "@/types";

type ProfilePageProps = {
  currentUser: { name: string; email: string; role: string };
  showToast: (message: string, type?: "success" | "error") => void;
};

export default function ProfilePage({ currentUser, showToast }: ProfilePageProps) {
  const [profile, setProfile] = useState<ProfileData>({
    firstName: currentUser.name.split(" ")[0],
    lastName: currentUser.name.split(" ")[1] || "",
    email: currentUser.email,
    phone: "+1 (555) 123-4567",
    bio: "Precious metal enthusiast and investor",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<ProfileData>(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
    showToast("Profile updated successfully!", "success");
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const handleChange = (field: keyof ProfileData, value: string) => {
    setEditedProfile({ ...editedProfile, [field]: value });
  };

  return (
    <section className="content-section">
      <div className="profile-container">
        <div className="panel profile-header-panel">
          <div className="profile-avatar">
            {profile.firstName[0]}{profile.lastName[0]}
          </div>
          <div className="profile-title">
            <h2>{profile.firstName} {profile.lastName}</h2>
            <p className="profile-email">{profile.email}</p>
            <span className={`role-badge ${currentUser.role}`}>{currentUser.role}</span>
          </div>
        </div>

        <div className="panel profile-form-panel">
          <div className="panel-header">
            <h3>Personal Information</h3>
            {!isEditing && (
              <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            )}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  className="form-input"
                />
              ) : (
                <div className="form-value">{profile.firstName}</div>
              )}
            </div>

            <div className="form-group">
              <label>Last Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  className="form-input"
                />
              ) : (
                <div className="form-value">{profile.lastName}</div>
              )}
            </div>

            <div className="form-group">
              <label>Email</label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="form-input"
                />
              ) : (
                <div className="form-value">{profile.email}</div>
              )}
            </div>

            <div className="form-group">
              <label>Phone</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedProfile.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="form-input"
                />
              ) : (
                <div className="form-value">{profile.phone}</div>
              )}
            </div>

            <div className="form-group full-width">
              <label>Bio</label>
              {isEditing ? (
                <textarea
                  value={editedProfile.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  className="form-input"
                  rows={3}
                />
              ) : (
                <div className="form-value">{profile.bio}</div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="form-actions">
              <button className="btn btn-primary" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="panel">
          <h3>Account Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">2</div>
              <div className="stat-label">Years Member</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">15</div>
              <div className="stat-label">Total Transactions</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">5</div>
              <div className="stat-label">Assets Tracked</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Gold</div>
              <div className="stat-label">Favorite Metal</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Section } from "@/types";

type HeaderProps = {
  activeSection: Section;
  currentTime: string;
};

export default function Header({ activeSection, currentTime }: HeaderProps) {
  const getSectionTitle = () => {
    switch (activeSection) {
      case "dashboard":
        return "Dashboard";
      case "realtime":
        return "Real-time Prices";
      case "assets":
        return "Asset Tracking";
      case "profile":
        return "Profile";
      case "account":
        return "Account Settings";
      case "admin":
        return "Admin Console";
      default:
        return "Dashboard";
    }
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <h1 className="page-title">{getSectionTitle()}</h1>
      </div>
      <div className="header-right">
        <div className="live-indicator">
          <span className="pulse"></span>
          <span>Live</span>
        </div>
        <div className="current-time">{currentTime}</div>
      </div>
    </header>
  );
}

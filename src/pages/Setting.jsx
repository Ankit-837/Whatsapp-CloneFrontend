import React, { useState } from "react";
import {
  User,
  MessageCircle,
  HelpCircle,
  Settings,
  LogOut,
} from "lucide-react";
import "../style/Setting.css";
import { useNavigate } from "react-router-dom";

const Setting = () => {
  const [theme, setTheme] = useState("Light");
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: "Account", hasArrow: true },
    { icon: MessageCircle, label: "Chats", hasArrow: true },
    { icon: HelpCircle, label: "Help", hasArrow: true },
  ];

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h1 className="title">Settings</h1>
        </div>

        {/* User Profile Section */}
        <div className="profileSection">
          <div className="profileContainer">
            <div className="avatar">
              <span className="avatarEmoji">👨‍💼</span>
            </div>
            <div>
              <h2 className="username">Virat Kohli</h2>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="menuContainer">
          {menuItems.map((item, index) => (
            <button key={index} className="menuItem">
              <div className="menuItemLeft">
                <item.icon className="menuIcon" />
                <span className="menuLabel">{item.label}</span>
              </div>
              {item.hasArrow && (
                <svg
                  className="arrow"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              )}
            </button>
          ))}

          {/* Theme Section */}
          <button className="menuItem">
            <div className="menuItemLeft">
              <Settings className="menuIcon" />
              <span className="menuLabel">Theme</span>
            </div>
            <div className="themeSection">
              <span className="themeText">{theme}</span>
              <svg
                className="arrow"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </button>
        </div>

        {/* Spacer */}
        <div className="spacer"></div>

        {/* Log out button */}
        <div className="logoutContainer">
          <button className="logoutButton">
            <LogOut className="logoutIcon" />
            <span className="logoutText" onClick={() => navigate("/login")}>
              Log out
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Setting;

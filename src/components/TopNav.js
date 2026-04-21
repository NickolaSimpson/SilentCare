import React from "react";
import { Heart, LogOut, MessageCircle } from "lucide-react";
import "../style.css";
const TopNav = ({
  title,
  subtitle,
  user = null,
  onLogout,
  showChatToggle = false,
  onChatToggle,
}) => {
  return (
    <nav className="top-nav">
      <div className="container">
        <ul>
          {/* Logo + Title */}
          <li className="flex items-center gap-3">
            <Heart className="purple-heart" />
            <div>
              <h1 className="title">SilentCare </h1>
              <p className="subtitle">{subtitle || title}</p>
            </div>
          </li>
          {/* User greeting (only when logged in) */}
          {user && (
            <li className="greeting">
              {user.role === "patient" && `Hello, ${user.name}`}
              {user.role === "doctor" && `Dr. ${user.name}`}
              {user.role === "admin" && `Admin, ${user.name}`}
            </li>
          )}
          {/* Actions */}
          {showChatToggle && (
            <li>
              <button className="action-btn relative" onClick={onChatToggle}>
                <MessageCircle className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </li>
          )}
          {user && (
            <li>
              <button className="action-btn" onClick={onLogout}>
                <LogOut className="w-6 h-6" />
              </button>
            </li>
          )}
          {/* For login/signup pages – show links instead */}
          {!user && (
            <>
              <li>
                <a
                  href="/login"
                  className="text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Login
                </a>
              </li>
              <li>
                <a
                  href="/signup"
                  className="text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Sign Up
                </a>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default TopNav;

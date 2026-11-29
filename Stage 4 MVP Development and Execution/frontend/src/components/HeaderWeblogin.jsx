import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import logo from "../assets/mamar-logo.svg";
import NotificationBell from "./NotificationBell";
import { getSession, logout, requestSession } from "../services/auth";
import "../styles/Weblogin/HeaderWeblogin.css"

const DASHBOARD_ROUTES = {
  contractor: "/contractor-dashboard",
  provider: "/provider-dashboard",
  worker: "/field-worker-dashboard",
  admin: "/admin",
};

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "How it works", to: "/#how-mamar-works" },
  { label: "Contractor Guide", to: "/contractor-guide" },
  { label: "Help & Support", to: "/help" },
  { label: "Contact Us", to: "/contact-us" },
];

function formatRole(role) {
  if (!role) return "";
  const label = String(role).replace(/[_-]+/g, " ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export default function HeaderWeblogin({ activePage = "" }) {
  const [session, setSession] = useState(() => getSession());
  const [menuOpen, setMenuOpen] = useState(false);

  const refreshSession = useCallback(() => {
    setSession(getSession());
  }, []);

  useEffect(() => {
    let mounted = true;

    const handleSessionUpdate = () => {
      if (mounted) refreshSession();
    };

    const handleLogout = () => {
      if (mounted) setSession(null);
    };

    // The auth service receives BroadcastChannel messages and updates this tab.
    // These events keep the React header in sync with that updated session.
    window.addEventListener("mamar:session-user-updated", handleSessionUpdate);
    window.addEventListener("mamar:session-updated", handleSessionUpdate);
    window.addEventListener("mamar:logout", handleLogout);
    window.addEventListener("focus", handleSessionUpdate);

    // Ask another open tab for its session when this page is opened.
    requestSession().then(() => {
      if (mounted) refreshSession();
    });

    refreshSession();

    return () => {
      mounted = false;
      window.removeEventListener("mamar:session-user-updated", handleSessionUpdate);
      window.removeEventListener("mamar:session-updated", handleSessionUpdate);
      window.removeEventListener("mamar:logout", handleLogout);
      window.removeEventListener("focus", handleSessionUpdate);
    };
  }, [refreshSession]);

  const handleLogoutClick = () => {
    logout();
    setSession(null);
    setMenuOpen(false);
  };

  const user = session?.user || null;
  const dashboardRoute = user ? DASHBOARD_ROUTES[user.role] : null;
  const displayName = user?.full_name?.trim() || "User";
  const roleLabel = formatRole(user?.role);

  return (
    <header className="weblogin-header">
      <Link
        to="/"
        className="weblogin-header-logo"
        aria-label="MAMAR home"
        onClick={() => setMenuOpen(false)}
      >
        <img src={logo} alt="MAMAR" />
      </Link>

      <nav
        id="weblogin-navigation"
        className={`weblogin-header-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className={activePage === link.label ? "is-active" : ""}
            aria-current={activePage === link.label ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="weblogin-header-actions">
        {user && dashboardRoute ? (
          <>
            <NotificationBell />

            <Link
              to={dashboardRoute}
              className="weblogin-header-dashboard"
              title={roleLabel ? `${displayName} · ${roleLabel}` : displayName}
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </Link>

            <Link
              to="/login"
              className="weblogin-header-signin"
              onClick={handleLogoutClick}
            >
              Log out
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="weblogin-header-signin"
              onClick={() => setMenuOpen(false)}
            >
              Sign in →
            </Link>
            <Link
              to="/register"
              className="weblogin-header-start"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </>
        )}

        <button
          type="button"
          className="weblogin-header-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="weblogin-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
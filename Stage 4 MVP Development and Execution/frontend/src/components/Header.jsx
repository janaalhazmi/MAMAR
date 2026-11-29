import { useState } from "react";
import { Link } from "react-router-dom";

import NotificationBell from "./NotificationBell";
import { getSession, logout } from "../services/auth";
import logo from "../assets/mamar-logo.svg";

function Header() {
  const session = getSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const sessionUser = session?.user;

  const displayName = sessionUser?.full_name?.trim() || "User";

  const roleLabel = sessionUser?.role
    ? sessionUser.role.replace(/[_-]+/g, " ")
    : "";

  return (
    <header className="hs-header">

      {/* Logo */}
      <Link to="/" className="hs-logo" aria-label="MAMAR home">
        <img src={logo} alt="MAMAR" />
      </Link>

      {/* Navigation */}
      <nav
        id="landing-nav"
        className={`hs-nav ${menuOpen ? "open" : ""}`}
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        <a
          href="/#how-mamar-works"
          onClick={() => setMenuOpen(false)}
        >
          How it works
        </a>

        <Link
          to="/contractor-guide"
          onClick={() => setMenuOpen(false)}
        >
          Contractor Guide
        </Link>

        <Link
          to="/register"
          onClick={() => setMenuOpen(false)}
        >
          Providers
        </Link>

        <Link
          to="/help"
          onClick={() => setMenuOpen(false)}
        >
          Help &amp; Support
        </Link>
      </nav>

      {/* Header Actions */}
      <div className="hs-header-actions">

        {session ? (
          <>
            <NotificationBell />

            <Link
              to={
                sessionUser.role === "provider"
                  ? "/provider-dashboard"
                  : "/contractor-dashboard"
              }
              className="hs-user"
            >
              <span className="hs-user-avatar">
                {displayName.charAt(0).toUpperCase()}
              </span>

              <span className="hs-user-info">
                <strong>{displayName}</strong>
                {roleLabel && <span>{roleLabel}</span>}
              </span>
            </Link>

            <button
              type="button"
              className="hs-btn hs-btn-light hs-signin"
              onClick={logout}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="hs-btn hs-btn-light hs-signin"
            >
              Sign in →
            </Link>

            <Link
              to="/register"
              className="hs-btn hs-btn-primary"
            >
              Get Started
            </Link>
          </>
        )}

        {/* Mobile Menu */}
        <button
          type="button"
          className="hs-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="landing-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>
    </header>
  );
}

export default Header;
import { useState } from "react";
import { Link } from "react-router-dom";

import logo from "../assets/mamar-logo.svg";
import { getSession } from "../services/auth";

/* Routes */
const ROUTES = {
  home: "/",
  login: "/login",
  signup: "/signup",
  contractorDashboard: "/contractor-dashboard",
};

/* Navigation */
const NAV_LINKS = [
  { label: "Home", to: ROUTES.home },
  { label: "How it works", to: ROUTES.home },
  { label: "Services", to: ROUTES.home },
  { label: "Contractor Guide", to: "/contractor-guide" },
  { label: "Help & Support", to: "/help" },
  { label: "Contact Us", to: "/contact-us" },
];

/* Format user role */
function formatRole(role) {
  if (!role) return "";

  const label = String(role).replace(/[_-]+/g, " ");

  return label.charAt(0).toUpperCase() + label.slice(1);
}

function Header({ activePage = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Get current session
  const sessionUser = getSession()?.user || null;

  const isSignedIn = Boolean(sessionUser);

  const displayName =
    sessionUser?.full_name?.trim() || "User";

  const roleLabel = formatRole(sessionUser?.role);

  // User information
  const userChip = (
    <>
      <span className="hs-user-avatar">
        {displayName.charAt(0).toUpperCase()}
      </span>

      <span className="hs-user-info">
        <strong>{displayName}</strong>

        {roleLabel && <span>{roleLabel}</span>}
      </span>
    </>
  );

  return (
    <header className="hs-header">

      {/* Logo */}
      <Link
        to={ROUTES.home}
        className="hs-logo"
        aria-label="MAMAR home"
      >
        <img src={logo} alt="MAMAR" />
      </Link>

      {/* Navigation */}
      <nav
        id="hs-nav"
        className={`hs-nav ${menuOpen ? "open" : ""}`}
        aria-label="Main navigation"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className={
              activePage === link.label
                ? "hs-nav-current"
                : ""
            }
            aria-current={
              activePage === link.label
                ? "page"
                : undefined
            }
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        {/* Sign in inside mobile navigation */}
        {!isSignedIn && (
          <Link
            to={ROUTES.login}
            className="hs-nav-signin"
            onClick={() => setMenuOpen(false)}
          >
            Sign in
          </Link>
        )}
      </nav>

      {/* Header Actions */}
      <div className="hs-header-actions">

        {isSignedIn ? (

          /* Logged-in User */
          sessionUser.role === "contractor" ? (

            <Link
              to={ROUTES.contractorDashboard}
              className="hs-user"
            >
              {userChip}
            </Link>

          ) : (

            <div className="hs-user">
              {userChip}
            </div>

          )

        ) : (

          /* Guest User */
          <>
            <Link
              to={ROUTES.login}
              className="hs-btn hs-btn-light hs-signin"
            >
              Sign in →
            </Link>

            <Link
              to={ROUTES.signup}
              className="hs-btn hs-btn-primary"
            >
              Get Started
            </Link>
          </>

        )}

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="hs-menu-button"
          aria-label={
            menuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={menuOpen}
          aria-controls="hs-nav"
          onClick={() =>
            setMenuOpen((open) => !open)
          }
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

      </div>
    </header>
  );
}

export default Header;
import NotificationBell from "./NotificationBell";
import { getSession, logout } from "../services/auth";
import { Link } from "react-router-dom";
import logo from "../assets/mamar-logo.svg";
import Button from "./Button";
import "../styles/pages/HelpSupportPage.css"

function Header() {
  const session = getSession();

  return (
    <header className="mamar-header">
      <Link to="/" className="mamar-header-logo">
        <img src={logo} alt="MAMAR Logo" />
      </Link>

      <div className="mamar-header-actions">
        {session ? (
          <>
            <NotificationBell />

            <Button
              to={
                session.user.role === "provider"
                  ? "/provider-dashboard"
                  : "/contractor-dashboard"
              }
            >
              Dashboard
            </Button>

            <Button to="/login" variant="secondary" onClick={logout}>
              Log out
            </Button>
          </>
        ) : (
          <>
            {/* Navigation links - same style as Help & Support */}
            <nav className="hs-nav landing-nav">
              <a href="/#how-mamar-works">How it works</a>

              <Link to="/contractor-guide">
                Contractor Guide
              </Link>

              <Link to="/register">
                Providers
              </Link>

              <Link to="/help">
                Help &amp; Support
              </Link>
            </nav>

            {/* Original buttons - unchanged */}
            <Button to="/login" variant="secondary">
              Sign in →
            </Button>

            <Button to="/register">
              Get Started
            </Button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
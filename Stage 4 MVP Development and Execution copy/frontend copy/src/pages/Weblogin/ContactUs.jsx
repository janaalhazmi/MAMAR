import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  Send,
  ExternalLink,
} from "lucide-react";

import logo from "../../assets/mamar-logo.svg";
import { getSession } from "../../services/auth";
import "../../styles/pages/ContactUs.css";

const teamMembers = [
  {
    name: "Jana Alhazmi",
    phone: "+966 55 706 9015",
    phoneLink: "+966557069015",
    linkedin: "https://www.linkedin.com/in/jana-alhazmi-29a94537a",
  },
  {
    name: "Razan Alkashr",
    phone: "+966 53 382 0604",
    phoneLink: "+966533820604",
    linkedin: "https://www.linkedin.com/in/razan-ku",
  },
];

function LinkedInIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18V9.67H5.57V18h2.77ZM6.95 8.53a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM18.43 18v-4.56c0-2.44-1.3-3.58-3.04-3.58a2.63 2.63 0 0 0-2.37 1.3V9.67h-2.77V18h2.77v-4.12c0-1.08.2-2.12 1.54-2.12 1.32 0 1.34 1.23 1.34 2.19V18h2.53Z" />
    </svg>
  );
}

function ContactUs() {
  const sessionUser = getSession()?.user || null;
  const isSignedIn = Boolean(sessionUser);

  const displayName = sessionUser?.full_name?.trim() || "User";
  const roleLabel = sessionUser?.role
    ? String(sessionUser.role)
        .replace(/[_-]+/g, " ")
        .replace(/^./, (character) => character.toUpperCase())
    : "";

  const userChip = (
    <>
      <span className="contact-user-avatar">
        {displayName.charAt(0).toUpperCase()}
      </span>

      <span className="contact-user-info">
        <strong>{displayName}</strong>
        {roleLabel && <span>{roleLabel}</span>}
      </span>
    </>
  );

  return (
    <div className="contact-page">
      {/* Header */}
      <header className="contact-header">
        <Link to="/" className="contact-logo" aria-label="MAMAR home">
          <img src={logo} alt="MAMAR" />
        </Link>

        <nav className="contact-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#how-mamar-works">How it works</Link>
          <Link to="/contractor-guide">Contractor Guide</Link>
          <Link to="/help">Help &amp; Support</Link>
          <Link
            to="/contact-us"
            className="contact-nav-active"
            aria-current="page"
          >
            Contact Us
          </Link>
        </nav>

        <div className="contact-header-actions">
          {isSignedIn ? (
            sessionUser.role === "contractor" ? (
              <Link to="/contractor-dashboard" className="contact-user">
                {userChip}
              </Link>
            ) : (
              <div className="contact-user">{userChip}</div>
            )
          ) : (
            <>
              <Link
                to="/login"
                className="contact-header-button contact-header-light"
              >
                Sign in →
              </Link>

              <Link
                to="/register"
                className="contact-header-button contact-header-primary"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="contact-hero">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">GET IN TOUCH</span>

            <h1>
              Let’s talk about <span>making things move.</span>
            </h1>

            <p>
              Have a question, an idea, or want to know more about MAMAR?
              We’d love to hear from you. Reach out to our team and we’ll be
              happy to help.
            </p>

            <a
              className="contact-hero-button"
              href="mailto:mamarcontactus@gmail.com"
            >
              Email our team <ArrowRight size={18} />
            </a>
          </div>

          <div className="contact-hero-decoration" aria-hidden="true">
            <div className="contact-decoration-card">
              <MessageCircle size={42} />

              <span>
                We’re here
                <br />
                to connect.
              </span>

              <div className="contact-decoration-line" />
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section className="contact-content">
          <div className="contact-section-heading">
            <span className="contact-section-label">CONTACT DETAILS</span>
            <h2>We’re just a message away.</h2>
            <p>Choose the easiest way to get in touch with MAMAR.</p>
          </div>

          <div className="contact-methods">
            <a
              className="contact-method-card"
              href="mailto:mamarcontactus@gmail.com"
            >
              <span className="contact-method-icon">
                <Mail size={23} />
              </span>

              <span className="contact-method-copy">
                <strong>Email us</strong>
                <small>For questions and general inquiries</small>
                <b>mamarcontactus@gmail.com</b>
              </span>

              <ArrowRight className="contact-method-arrow" size={20} />
            </a>

            <a
              className="contact-method-card"
              href="mailto:mamarcontactus@gmail.com?subject=MAMAR%20Inquiry"
            >
              <span className="contact-method-icon">
                <Send size={23} />
              </span>

              <span className="contact-method-copy">
                <strong>Send an inquiry</strong>
                <small>Start a conversation with our team</small>
                <b>Write to MAMAR</b>
              </span>

              <ArrowRight className="contact-method-arrow" size={20} />
            </a>
          </div>

          {/* Team */}
          <section className="contact-team-section">
            <div className="contact-section-heading">
              <span className="contact-section-label">MEET THE TEAM</span>
              <h2>The people behind MAMAR.</h2>
              <p>Connect with our team members directly.</p>
            </div>

            <div className="contact-team-grid">
              {teamMembers.map((member, index) => (
                <article className="contact-team-card" key={member.name}>
                  <div className="contact-team-card-top">
                    <div className="contact-avatar">
                      {member.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <span className="contact-team-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{member.name}</h3>
                  <p className="contact-team-role">MAMAR Team</p>

                  <div className="contact-team-actions">
                    <a
                      href={`tel:${member.phoneLink}`}
                      aria-label={`Call ${member.name}`}
                    >
                      <Phone size={17} />
                      <span>{member.phone}</span>
                    </a>

                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} LinkedIn profile`}
                    >
                      <LinkedInIcon />
                      <span>LinkedIn profile</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p className="contact-team-note">
              More MAMAR team members will be added here soon.
            </p>
          </section>

          {/* Bottom CTA */}
          <section className="contact-bottom-cta">
            <div>
              <span className="contact-section-label">LET’S CONNECT</span>
              <h2>Have something in mind?</h2>
              <p>Tell us what you need and we’ll get back to you.</p>
            </div>

            <a
              href="mailto:mamarcontactus@gmail.com"
              className="contact-cta-button"
            >
              Contact MAMAR <ArrowRight size={18} />
            </a>
          </section>
        </section>
      </main>

      {/* Footer */}
      <footer className="contact-footer">
        <Link to="/" className="contact-footer-logo">
          <img src={logo} alt="MAMAR" />
        </Link>

        <span>
          © {new Date().getFullYear()} MAMAR. All rights reserved.
        </span>

        <a href="mailto:mamarcontactus@gmail.com">
          mamarcontactus@gmail.com
        </a>
      </footer>
    </div>
  );
}

export default ContactUs;
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import HeaderWeblogin from "../../components/HeaderWeblogin";
import Turnstile from "../../components/Turnstile";
import { requestPasswordReset, resetPassword } from "../../services/api";
import { isStrongPassword, PASSWORD_MESSAGE } from "../../services/passwordRules";
import { turnstileOn } from "../../services/turnstile";

const RESEND_SECONDS = 60;
const SENT_MESSAGE =
  "If this email has a MAMAR account, we sent a 6-digit passcode to it. It works for 10 minutes.";

// Forgot password in two steps on one page:
// 1) the email: POST /auth/forgot-password sends a passcode to it.
// 2) the passcode and the new password: POST /auth/reset-password, then back to the login page.
function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [passcode, setPasscode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [captcha, setCaptcha] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);

  // Counts down one second at a time until the passcode can be asked for again.
  useEffect(() => {
    if (resendSeconds <= 0) return undefined;
    const timer = setTimeout(() => setResendSeconds((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendSeconds]);

  async function sendCode(address) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await requestPasswordReset(address);
      setStep("reset");
      setNotice(SENT_MESSAGE);
      setResendSeconds(RESEND_SECONDS);
    } catch (requestError) {
      setError(requestError.message || "Unable to send the passcode. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleEmailSubmit(event) {
    event.preventDefault();
    if (busy) return;
    const value = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setEmail(value);
    await sendCode(value);
  }

  async function handleResend() {
    if (busy || resendSeconds > 0) return;
    await sendCode(email);
  }

  function handlePasswordChange(event) {
    const value = event.target.value;
    setPassword(value);
    setError(value && !isStrongPassword(value) ? PASSWORD_MESSAGE : "");
  }

  async function handleResetSubmit(event) {
    event.preventDefault();
    if (busy) return;
    setError("");
    setNotice("");

    if (!/^\d{6}$/.test(passcode)) {
      setError("Please enter the 6-digit passcode.");
      return;
    }
    if (!isStrongPassword(password)) {
      setError(PASSWORD_MESSAGE);
      return;
    }
    if (password !== confirmPassword) {
      setError("The two passwords do not match.");
      return;
    }
    if (turnstileOn && !captcha) {
      setError("Please confirm you are not a robot.");
      return;
    }

    setBusy(true);
    try {
      await resetPassword(email, passcode, password, captcha);
      navigate("/login", {
        replace: true,
        state: { message: "Your password was changed. Please sign in with the new password." },
      });
    } catch (requestError) {
      // One Turnstile token works only once: get a new one for the next try.
      setCaptchaReset((count) => count + 1);
      setError(requestError.message || "Unable to reset your password.");
    } finally {
      setBusy(false);
    }
  }

  function changeEmail() {
    setStep("email");
    setPasscode("");
    setPassword("");
    setConfirmPassword("");
    setError("");
    setNotice("");
    setResendSeconds(0);
  }

  return (
    <div className="signup-page">
      <HeaderWeblogin />

      <main className="signup-main">
        <section className="signup-card verification-card">
          <h1>Forgot password</h1>

          {step === "email" ? (
            <>
              <p className="signup-subtitle">
                Enter the email of your account and we will send you a passcode to set a new password.
              </p>

              <form className="signup-form" onSubmit={handleEmailSubmit} noValidate>
                <div className="signup-field">
                  <label htmlFor="forgotEmail">Email</label>
                  <input
                    id="forgotEmail"
                    name="forgotEmail"
                    type="email"
                    autoComplete="email"
                    placeholder="you@gmail.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>

                {error && <p className="signup-error" role="alert">{error}</p>}

                <button type="submit" className="signup-submit" disabled={busy}>
                  {busy ? "Sending passcode..." : "Send passcode →"}
                </button>
              </form>
            </>
          ) : (
            <>
              <p className="signup-subtitle">
                Enter the passcode sent to <strong>{email}</strong> and choose a new password.
              </p>

              <form className="signup-form" onSubmit={handleResetSubmit} noValidate>
                <div className="signup-field">
                  <label htmlFor="resetPasscode">Passcode</label>
                  <input
                    id="resetPasscode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="Enter your 6-digit passcode"
                    value={passcode}
                    onChange={(event) => setPasscode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                    maxLength={6}
                    required
                  />
                </div>

                <div className="signup-field">
                  <label htmlFor="resetPassword">New password</label>
                  <div className="signup-password-wrapper">
                    <input
                      id="resetPassword"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create a new password"
                      value={password}
                      onChange={handlePasswordChange}
                      required
                    />
                    <button
                      type="button"
                      className="signup-eye-btn"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((current) => !current)}
                    >
                      ◉
                    </button>
                  </div>
                </div>

                <div className="signup-field">
                  <label htmlFor="resetConfirmPassword">Confirm new password</label>
                  <input
                    id="resetConfirmPassword"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Type the new password again"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                  />
                </div>

                {error && <p className="signup-error" role="alert">{error}</p>}
                {!error && notice && <p className="signup-success" role="status">{notice}</p>}

                <Turnstile onToken={setCaptcha} resetKey={captchaReset} />

                <button type="submit" className="signup-submit" disabled={busy}>
                  {busy ? "Saving..." : "Set new password →"}
                </button>

                <button
                  type="button"
                  className="verification-back"
                  onClick={handleResend}
                  disabled={busy || resendSeconds > 0}
                >
                  {resendSeconds > 0 ? `Resend passcode in ${resendSeconds}s` : "Resend passcode"}
                </button>

                <button type="button" className="verification-back" onClick={changeEmail}>
                  Use another email
                </button>
              </form>
            </>
          )}

          <p className="signup-existing">Remember your password?</p>
          <Link to="/login" className="signup-login-link">
            Sign in
          </Link>
        </section>
      </main>
    </div>
  );
}

export default ForgotPasswordPage;

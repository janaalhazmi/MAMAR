import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
// 113 موجوده في سطر
import { loginUser } from "../../services/api";
// 100 , 109 موجوده في سطر
import { logout, saveSession } from "../../services/auth";
import Turnstile from "../../components/Turnstile";
import { turnstileOn } from "../../services/turnstile";
import HeaderWeblogin from "../../components/HeaderWeblogin";
import Button from "../../components/Button";
import logo from "../../assets/mamar-logo.svg";
import "../../styles/Weblogin/Login.css";

const roles = [
  {
    id: "contractor",
    label: "Contractor",
  },
  {
    id: "provider",
    label: "Provider",
  },
  {
    id: "worker",
    label: "Field Worker",
  },
];

const dashboardRoutes = {
  contractor: "/contractor-dashboard",
  provider: "/provider-dashboard",
  worker: "/field-worker-dashboard",
  admin: "/admin",
};

function LoginPage() {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  // A message from the page that opened the login page, for example after
  // creating an account or when the session has ended.
  const loginState = useLocation().state;
  const notice = loginState?.message;
  // The page that sent the user here (for example a scanned site QR), opened again after login.
  const from = typeof loginState?.from === "string" && loginState.from.startsWith("/") && !loginState.from.startsWith("//")
    ? loginState.from
    : null;
  // The robot check token, and a counter that gets a new token after a failed try.
  const [captcha, setCaptcha] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setError("");
    const form = event.currentTarget;
    const email = form.loginEmail.value.trim().toLowerCase();
    const password = form.loginPassword.value;
    if (turnstileOn && !captcha) {
      setError("Please confirm you are not a robot.");
      return;
    }
    setLoading(true);
    try {
      // Only this tab: a wrong password here must not log out the other tabs.
      logout(false);
      const data = await loginUser(email, password, captcha);
      // The admin has no account type button: any choice (or none) signs the admin in.
      if (data.user.role !== "admin" && !role) {
        throw new Error("Please select your account type.");
      }
      if (data.user.role !== "admin" && data.user.role !== role) {
        throw new Error("The selected account type does not match your account.");
      }
      saveSession(data);
      navigate(from || dashboardRoutes[data.user.role], { replace: true });
    } catch (err) {
      setError(err.message);
      setCaptchaReset((count) => count + 1);
    } finally {
      setLoading(false);
  }
  };


  return (
    <div className="login-page">
      <HeaderWeblogin />

      <main className="login-main">
        <section className="login-card">
          <img
            src={logo}
            alt="MAMAR"
            className="login-logo"
          />

          <h1>Welcome back</h1>

          <div className="role-buttons">
            {roles.map((accountRole) => (
              <button
                key={accountRole.id}
                type="button"
                className={`role-btn ${
                  role === accountRole.id ? "active" : ""
                }`}
                onClick={() => setRole(accountRole.id)}
              >
                {accountRole.label}
              </button>
            ))}
          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >
            <div className="login-field">
              <label htmlFor="loginEmail">
                Email
              </label>

              <input
                id="loginEmail"
                name="loginEmail"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            <div className="login-field">
              <div className="password-heading">
                <label htmlFor="loginPassword">
                  Password
                </label>

                <Link to="/forgot-password">
                  Forgot?
                </Link>
              </div>

              <div className="password-input">
                <input
                  id="loginPassword"
                  name="loginPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="eye-btn"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                >
                  ◉
                </button>
              </div>
            </div>

            <Turnstile onToken={setCaptcha} resetKey={captchaReset} />
            {error && <p role="alert">{error}</p>}
            {!error && notice && <p role="status">{notice}</p>}
            <Button
              disabled={loading}
              type="submit"
              className="login-submit"
            >
              {loading ? "Signing in..." : "Login now"}
            </Button>
          </form>

          <div className="login-or">
            Or
          </div>

          <Link
            to="/register"
            className="create-account"
          >
            Create account
          </Link>
        </section>
      </main>
    </div>
  );
}

export default LoginPage;

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import Logo from "../components/Logo";
import PasswordField from "../components/PasswordField";
import api from "../api";
import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setServerError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await api.get("/sanctum/csrf-cookie");

      const response = await api.post("/api/login", {
        email: email.trim(),
        password,
        remember,
      });

      navigate(`/dashboard/${response.data.user.role}`, {
        replace: true,
      });
    } catch (err) {
      if (err.response?.status === 422) {
        const validationErrors = {};

        Object.entries(err.response.data.errors || {}).forEach(
          ([field, messages]) => {
            validationErrors[field] = messages[0];
          },
        );

        setErrors(validationErrors);
      } else {
        setServerError(
          err.response?.data?.message || "Unable to log in. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="logo-link">
          <Logo />
        </Link>

        <h1>Welcome back</h1>

        <p>Sign in to your CargoFlow account.</p>

        {location.state?.message && (
          <div className="auth-success" role="status">
            {location.state.message}
          </div>
        )}

        <form onSubmit={handleLogin} noValidate>
          {serverError && (
            <div className="auth-error" role="alert">
              {serverError}
            </div>
          )}

          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((previous) => ({
                ...previous,
                email: "",
              }));
            }}
            autoComplete="email"
          />

          {errors.email && <span className="field-error">{errors.email}</span>}

          <label htmlFor="password">Password</label>

          <PasswordField
            id="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((previous) => ({
                ...previous,
                password: "",
              }));
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          {errors.password && (
            <span className="field-error">{errors.password}</span>
          )}

          <label className="remember-me">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </div>

        <Link className="back-home" to="/">
          Back to homepage
        </Link>
      </div>
    </main>
  );
}

export default Login;

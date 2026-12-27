import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import PasswordField from "../components/PasswordField";
import api from "../api";
import "../styles/Auth.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "customer",

    company_name: "",
    pan_number: "",
    company_address: "",
    contact_number: "",
    pan_certificate: null,

    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: form.password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /\p{Lu}/u.test(form.password),
    },
    {
      label: "One lowercase letter",
      valid: /\p{Ll}/u.test(form.password),
    },
    {
      label: "One number",
      valid: /\p{N}/u.test(form.password),
    },
    {
      label: "One special character",
      valid: /[\p{P}\p{S}]/u.test(form.password),
    },
  ];

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setServerError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!["customer", "operator"].includes(form.role)) {
      newErrors.role = "Select a valid account type.";
    }

    if (form.role === "operator") {
      if (!form.company_name.trim()) {
        newErrors.company_name = "Company name is required.";
      }

      if (!/^[0-9]{9}$/.test(form.pan_number)) {
        newErrors.pan_number = "PAN must contain exactly 9 digits.";
      }

      if (!form.company_address.trim()) {
        newErrors.company_address = "Company address is required.";
      }

      if (!/^\+?[0-9]{7,15}$/.test(form.contact_number)) {
        newErrors.contact_number = "Enter a valid contact number.";
      }

      if (!form.pan_certificate) {
        newErrors.pan_certificate = "Upload your PAN certificate.";
      } else if (!/\.(pdf|jpg|jpeg|png)$/i.test(form.pan_certificate.name)) {
        newErrors.pan_certificate = "Only PDF, JPG and PNG are allowed.";
      } else if (form.pan_certificate.size > 2 * 1024 * 1024) {
        newErrors.pan_certificate = "File size must not exceed 2 MB.";
      }
    }

    if (!passwordRules.every((rule) => rule.valid)) {
      newErrors.password = "Meet all password requirements.";
    }

    if (!form.password_confirmation) {
      newErrors.password_confirmation = "Please confirm your password.";
    } else if (form.password !== form.password_confirmation) {
      newErrors.password_confirmation = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    setServerError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", form.name.trim());
      formData.append("email", form.email.trim());
      formData.append("role", form.role);
      formData.append("password", form.password);

      formData.append("password_confirmation", form.password_confirmation);

      if (form.role === "operator") {
        formData.append("company_name", form.company_name.trim());

        formData.append("pan_number", form.pan_number);

        formData.append("company_address", form.company_address.trim());

        formData.append("contact_number", form.contact_number);

        formData.append("pan_certificate", form.pan_certificate);
      }

      await api.get("/sanctum/csrf-cookie");

      await api.post("/api/register", formData);

      navigate("/login", {
        replace: true,
        state: {
          email: form.email.trim(),

          message:
            form.role === "operator"
              ? "Registration successful. Your documents are awaiting administrator approval."
              : "Registration successful. You can now sign in.",
        },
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
          err.response?.data?.message ||
            "Registration failed. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card register-card">
        <Link to="/" className="logo-link">
          <Logo />
        </Link>

        <h1>Create your account</h1>

        <p>Join CargoFlow and simplify your freight operations.</p>

        <form onSubmit={handleRegister} noValidate>
          {serverError && (
            <div className="auth-error" role="alert">
              {serverError}
            </div>
          )}

          <label htmlFor="role">Account type</label>

          <select
            id="role"
            value={form.role}
            onChange={(e) => updateField("role", e.target.value)}
          >
            <option value="customer">Factory / Customer</option>

            <option value="operator">Transport Operator</option>
          </select>

          {errors.role && <span className="field-error">{errors.role}</span>}

          <label htmlFor="name">Full name</label>

          <input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            autoComplete="name"
          />

          {errors.name && <span className="field-error">{errors.name}</span>}

          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            autoComplete="email"
          />

          {errors.email && <span className="field-error">{errors.email}</span>}

          {form.role === "operator" && (
            <>
              <div className="account-notice">
                Transport companies must provide valid business information and
                their PAN certificate for verification.
              </div>

              <h3 style={{ marginBottom: "18px" }}>Business Information</h3>

              <label htmlFor="company_name">Registered company name</label>

              <input
                id="company_name"
                type="text"
                placeholder="Enter registered company name"
                value={form.company_name}
                onChange={(e) => updateField("company_name", e.target.value)}
              />

              {errors.company_name && (
                <span className="field-error">{errors.company_name}</span>
              )}

              <label htmlFor="pan_number">Company PAN number</label>

              <input
                id="pan_number"
                type="text"
                inputMode="numeric"
                maxLength={9}
                placeholder="Enter 9-digit PAN number"
                value={form.pan_number}
                onChange={(e) =>
                  updateField("pan_number", e.target.value.replace(/\D/g, ""))
                }
              />

              {errors.pan_number && (
                <span className="field-error">{errors.pan_number}</span>
              )}

              <label htmlFor="company_address">Company address</label>

              <input
                id="company_address"
                type="text"
                placeholder="Enter company address"
                value={form.company_address}
                onChange={(e) => updateField("company_address", e.target.value)}
              />

              {errors.company_address && (
                <span className="field-error">{errors.company_address}</span>
              )}

              <label htmlFor="contact_number">Contact number</label>

              <input
                id="contact_number"
                type="tel"
                placeholder="Enter company phone number"
                value={form.contact_number}
                onChange={(e) => updateField("contact_number", e.target.value)}
              />

              {errors.contact_number && (
                <span className="field-error">{errors.contact_number}</span>
              )}

              <label htmlFor="pan_certificate">Upload PAN certificate</label>

              <input
                id="pan_certificate"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  updateField("pan_certificate", e.target.files[0] || null)
                }
              />

              {errors.pan_certificate && (
                <span className="field-error">{errors.pan_certificate}</span>
              )}

              <p style={{ fontSize: "13px" }}>
                Accepted formats: PDF, JPG and PNG. Maximum file size: 2 MB.
              </p>
            </>
          )}

          <label htmlFor="password">Password</label>

          <PasswordField
            id="password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            placeholder="Create a strong password"
          />

          {errors.password && (
            <span className="field-error">{errors.password}</span>
          )}

          <div className="password-requirements">
            <div className="strength-bar">
              {passwordRules.map((rule) => (
                <span
                  key={rule.label}
                  className={rule.valid ? "strength-filled" : ""}
                />
              ))}
            </div>

            {passwordRules.map((rule) => (
              <div
                key={rule.label}
                className={rule.valid ? "rule-valid" : "rule-invalid"}
              >
                {rule.valid ? "✓" : "○"} {rule.label}
              </div>
            ))}
          </div>

          <label htmlFor="password_confirmation">Confirm password</label>

          <PasswordField
            id="password_confirmation"
            value={form.password_confirmation}
            onChange={(e) =>
              updateField("password_confirmation", e.target.value)
            }
            placeholder="Re-enter your password"
          />

          {errors.password_confirmation && (
            <span className="field-error">{errors.password_confirmation}</span>
          )}

          {form.password_confirmation &&
            form.password === form.password_confirmation && (
              <span className="field-success">✓ Passwords match</span>
            )}

          {form.password_confirmation &&
            form.password !== form.password_confirmation &&
            !errors.password_confirmation && (
              <span className="field-error">Passwords do not match</span>
            )}

          <button type="submit" disabled={loading}>
            {loading
              ? "Creating account..."
              : form.role === "operator"
                ? "Submit for verification"
                : "Create account"}
          </button>
        </form>

        <div className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>

        <Link to="/" className="back-home">
          Back to homepage
        </Link>
      </div>
    </main>
  );
}

export default Register;

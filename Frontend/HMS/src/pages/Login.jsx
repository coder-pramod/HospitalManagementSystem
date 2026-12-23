import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await loginUser(formData);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-wrapper">

        {/* Left Section */}
        <div className="login-left">

          <div className="login-brand">
            <div className="login-logo">✚</div>
            <span>MediCare HMS</span>
          </div>

          <div className="login-left-content">
            <h1>
              Hospital Management
              <span> Made Simple.</span>
            </h1>

            <p>
              Manage patients, doctors, appointments and
              hospital operations from one secure platform.
            </p>

            <div className="login-features">
              <div>
                <span>✓</span>
                Easy Patient Management
              </div>

              <div>
                <span>✓</span>
                Appointment Tracking
              </div>

              <div>
                <span>✓</span>
                Secure Data Management
              </div>
            </div>
          </div>

          <div className="login-left-footer">
            © 2026 MediCare HMS. All rights reserved.
          </div>

        </div>

        {/* Right Section */}
        <div className="login-right">

          <div className="login-form-container">

            <div className="login-welcome">
              <div className="login-welcome-icon">✚</div>

              <h2>Welcome Back!</h2>

              <p>
                Please login to access your account.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="login-field">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="login-field">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
                {!loading && <span> →</span>}
              </button>

            </form>

            <div className="login-security">
              <span>🔒</span>
              Your account information is protected and secure.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
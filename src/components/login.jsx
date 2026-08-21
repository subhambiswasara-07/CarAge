import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Login Data:", formData);

   
  };

  return (
    <div className="ca-login-page">
      {/* Background */}
      <div className="ca-login-bg-grid"></div>

      <div className="ca-login-glow ca-login-glow-one"></div>
      <div className="ca-login-glow ca-login-glow-two"></div>

      {/* Decorative background lines */}
      <div className="ca-login-circuit ca-login-circuit-left"></div>
      <div className="ca-login-circuit ca-login-circuit-right"></div>

      {/* Login Card */}
      <div className="ca-login-card">
        {/* CarAge */}
        <div className="ca-login-brand">
          <span className="ca-login-brand-white">Car</span>
          <span className="ca-login-brand-red">Age</span>
        </div>

        <div className="ca-login-brand-line"></div>

        {/* Heading */}
        <div className="ca-login-heading">
          <h1>
            WELCOME <span>BACK</span>
          </h1>

          <p>Log in to continue</p>
        </div>

        {/* Form */}
        <form className="ca-login-form" onSubmit={handleLogin}>
          {/* Username */}
          <div className="ca-login-input-group">
            <span className="ca-login-input-icon">
              <svg viewBox="0 0 24 24">
                <path d="M20 21a8 8 0 0 0-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="ca-login-input-group">
            <span className="ca-login-input-icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="ca-login-input-group">
            <span className="ca-login-input-icon">
              <svg viewBox="0 0 24 24">
                <rect x="5" y="10" width="14" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
            </span>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="ca-login-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? "◉" : "Ｏ "}
            </button>
          </div>

          {/* Login button */}
          <button type="submit" className="ca-login-submit">
            <span>LOG IN</span>
            <span className="ca-login-arrow">→</span>
          </button>
        </form>

        {/* Divider */}
        <div className="ca-login-divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        {/* Bottom links */}
        <div className="ca-login-links">
          <button type="button" className="ca-login-forgot">
            Forgot Password?
          </button>

          <button
            type="button"
            className="ca-login-home"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;


// echo "# CarAge" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/subhambiswasara-07/CarAge.git
// git push -u origin main
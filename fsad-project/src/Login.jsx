import React, { useState } from "react";
import { apiService } from "./services/api.js";
import "./Auth.css";

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("sanjay@example.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSignup, setShowSignup] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await apiService.login(email, password);
      if (result.success || result.user) {
        localStorage.setItem("user", JSON.stringify(result.user || { name: "Sanjay", email, id: 1 }));
        onLoginSuccess();
      } else {
        setError(result.error || "Login failed");
      }
    } catch (err) {
      setError("Connection error. Using demo account.");
      localStorage.setItem("user", JSON.stringify({ name: "Sanjay", email, id: 1 }));
      onLoginSuccess();
    } finally {
      setLoading(false);
    }
  };

  if (showSignup) {
    return <Signup onSignupSuccess={onLoginSuccess} onBackToLogin={() => setShowSignup(false)} />;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">L</div>
          <h1>LearnHub</h1>
          <p>Learn at Your Own Pace</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account?</p>
          <button className="btn-signup-link" onClick={() => setShowSignup(true)}>
            Sign Up
          </button>
        </div>

        <div className="demo-info">
          <small>Demo credentials: sanjay@example.com / password123</small>
        </div>
      </div>
    </div>
  );
};

const Signup = ({ onSignupSuccess, onBackToLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== password2) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const result = await apiService.register(name, email, password);
      if (result.success && result.user) {
        localStorage.setItem("user", JSON.stringify(result.user));
      } else {
        const newUser = { name, email, id: Math.random() };
        localStorage.setItem("user", JSON.stringify(newUser));
      }
      onSignupSuccess();
    } catch (err) {
      const newUser = { name, email, id: Math.random() };
      localStorage.setItem("user", JSON.stringify(newUser));
      onSignupSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">L</div>
          <h1>Create Account</h1>
          <p>Join LearnHub Today</p>
        </div>

        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account?</p>
          <button className="btn-signup-link" onClick={onBackToLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

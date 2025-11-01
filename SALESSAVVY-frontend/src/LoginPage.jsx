import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./assets/styles.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      return;
    }

    try {
  const response = await fetch("http://localhost:9090/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      // Some backend errors (CORS or server errors) may return plain text instead of JSON
      const text = await response.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch (parseErr) {
        // Not JSON — backend sent plain text (e.g. "Invalid CORS request")
      }

      if (response.ok) {
        localStorage.setItem("username", username);


        const role = data?.role;
        if (role === "CUSTOMER") {
          navigate("/customerhome");
        } else if (role === "ADMIN") {
          navigate("/adminhome");
        } else {
          navigate("/"); // Redirect to a default page if role is unknown
        }
      } else {
        // Prefer structured error message from JSON if available, otherwise show raw text
        const errorMessage = data?.error || data?.message || text || "Something went wrong. Please try again.";
        throw new Error(errorMessage);
      }
    } catch (err) {
      setError(err.message || "Unexpected error occurred");
    }
  };

  return (
    <div className="page-layout">
      <div className="page-container">
        <div className="form-container">
          <h1 className="form-title">Login</h1>
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={handleSignIn} className="form-content">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <button type="submit" className="form-button">
              Sign In
            </button>
          </form>
          <div className="form-footer">
            <a href="/register" className="form-link">
              New User? Sign up here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

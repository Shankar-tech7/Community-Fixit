// Client/src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { login } from "../api/issueApi";
import "../styles/main.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { role } = useParams(); // "user" or "admin"
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const res = await login({ email, password, role });
      // backend should return { user, token } (or similar)
      if (!res || !res.token || !res.user) {
        setErr("Invalid server response");
        return;
      }

      // save safely
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      // navigate to appropriate dashboard
      if (role === "admin") navigate("/admin/dashboard");
      else navigate("/user/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setErr(error.response?.data?.message || error.message || "Login failed");
    }
  }

  return (
    <div className="auth-container">
      <h2>{role === "admin" ? "Officer Login" : "Citizen Login"}</h2>
      <form onSubmit={submit} className="auth-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        {err && <div className="error">{err}</div>}
      </form>

      <div className="auth-switch">
        <p>Don't have an account?</p>
        <Link to={`/register/${role}`} className="link-btn">
          Register here
        </Link>
      </div>
    </div>
  );
}

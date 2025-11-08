// Client/src/components/Register.jsx
import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { register } from "../api/issueApi";
import "../styles/main.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { role } = useParams();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const res = await register({ name, email, password, role });
      if (!res || !res.token || !res.user) {
        setErr("Invalid server response");
        return;
      }

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      if (role === "admin") navigate("/admin/dashboard");
      else navigate("/user/dashboard");
    } catch (error) {
      console.error("Register error:", error);
      setErr(error.response?.data?.message || error.message || "Registration failed");
    }
  }

  return (
    <div className="auth-container">
      <h2>{role === "admin" ? "Officer Register" : "Citizen Register"}</h2>
      <form onSubmit={submit} className="auth-form">
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
        <button type="submit">Register</button>
        {err && <div className="error">{err}</div>}
      </form>

      <div className="auth-switch">
        <p>Already have an account?</p>
        <Link to={`/login/${role}`} className="link-btn">
          Login here
        </Link>
      </div>
    </div>
  );
}

// client/src/components/Navbar.jsx
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LanguageContext } from "../contexts/LanguageContext";
import { languages } from "../i18n";

export default function Navbar({ user, logout }) {
  const { lang, setLang, t } = useContext(LanguageContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/"); // redirect to home role selection
  }

  return (
    <nav className="navbar">
      <h2 className="logo">CivicFix</h2>
      <div className="nav-links">
        <Link to="/">{t("homeTitle")}</Link>
        <Link to="/about">About</Link>
        {!user && <Link to="/login">{t("login")}</Link>}
        {!user && <Link to="/register">{t("register")}</Link>}
        {user && user.role === "user" && <Link to="/dashboard">My Dashboard</Link>}
        {user && user.role === "admin" && <Link to="/admin">Admin</Link>}
        {user && <button onClick={handleLogout} className="logout-btn">{t("logout")}</button>}
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="lang-select">
          {Object.entries(languages).map(([code, name]) => <option value={code} key={code}>{name}</option>)}
        </select>
      </div>
    </nav>
  );
}

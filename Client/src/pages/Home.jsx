import React from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../contexts/LanguageContext";
import "../styles/main.css";

export default function Home() {
  const navigate = useNavigate();
  const { lang, setLang, t } = useLang();

  return (
    <div className="home">
      <h1>{t("welcome") || "Welcome to Community-Fixit"}</h1>
      <p>{t("chooseRole") || "Please choose your role to continue"}</p>

      <div>
        <select
          className="lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
          <option value="ta">தமிழ்</option>
          <option value="te">తెలుగు</option>
        </select>
      </div>

      <div style={{ marginTop: "30px" }}>
        <button className="role-btn" onClick={() => navigate("/login/user")}>
          👤 {t("citizen")}
        </button>
        <button className="role-btn" onClick={() => navigate("/login/admin")}>
          🏛️ {t("officer")}
        </button>
      </div>
    </div>
  );
}

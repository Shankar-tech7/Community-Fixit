import React, { useEffect, useState } from "react";
import { getAllIssues, updateStatus } from "../api/issueApi";
import "../styles/main.css";

export default function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    if (user === null) return;
    if (!user || !token) {
      window.location.href = "/";
    }
  }, [user, token]);

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const data = await getAllIssues(token);
        setIssues(data);
      } catch (err) {
        console.error("❌ Error loading issues:", err);
      }
    })();
  }, [token]);

  async function changeStatus(id, status) {
    try {
      const updated = await updateStatus(id, status, token);
      setIssues((prev) =>
        prev.map((i) => (i._id === updated._id ? updated : i))
      );
      alert(`✅ Marked as ${status}`);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update status");
    }
  }

  function logout() {
    localStorage.clear();
    window.location.href = "/";
  }

  if (!user) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <div className="navtop">
        <h2>Government Officer Dashboard</h2>
        <div className="user-info">
          <span>🏛️ {user?.name}</span>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <h3>📋 Reported Issues</h3>
      <div className="issue-list">
        {issues.length === 0 && <p>No reports found.</p>}
        {issues.map((i) => (
          <div key={i._id} className="issue-card">
            <h4>{i.title}</h4>
            <p>{i.description}</p>
            <p>📂 {i.category}</p>
            <p>📍 {i.address}</p>
            <p>
              👤 {i.user?.name} ({i.user?.email})
            </p>
            <p>
              📊{" "}
              <strong
                style={{
                  color:
                    i.status === "Resolved"
                      ? "green"
                      : i.status === "In Progress"
                      ? "orange"
                      : "red",
                }}
              >
                {i.status}
              </strong>
            </p>
            <p>
              🕒{" "}
              {new Date(i.createdAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
            {i.image && (
              <img
                src={`http://localhost:5001/uploads/${i.image}`}
                alt="issue"
                className="issue-img"
              />
            )}
            <div className="admin-actions">
              <button onClick={() => changeStatus(i._id, "In Progress")}>
                Under Resolve
              </button>
              <button onClick={() => changeStatus(i._id, "Resolved")}>
                Resolved
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

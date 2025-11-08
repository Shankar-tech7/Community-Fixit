import React, { useEffect, useState } from "react";
import { createIssue, getMyIssues } from "../api/issueApi";
import "../styles/main.css";

export default function UserDashboard() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Road");
  const [image, setImage] = useState(null);
  const [issues, setIssues] = useState([]);
  const [location, setLocation] = useState({ address: "", lat: "", lng: "" });
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // ✅ safely load user
    try {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    } catch {
      setUser(null);
    }
  }, []);

  const token = localStorage.getItem("token");

  // Redirect if no user or token
  useEffect(() => {
    if (user === null) return; // wait until we load localStorage
    if (!user || !token) {
      window.location.href = "/";
    }
  }, [user, token]);

  // ✅ Fetch user's issues
  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const data = await getMyIssues(token);
        setIssues(data);
      } catch (err) {
        console.error("❌ Error fetching issues:", err);
      }
    })();
  }, [token]);

  // ✅ Detect user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
            );
            const data = await res.json();
            setLocation({
              lat,
              lng,
              address: data.display_name || "Location detected",
            });
          } catch {
            setLocation({ lat, lng, address: "Location detected" });
          }
        },
        (err) => {
          console.warn("⚠️ Location access denied:", err);
          setLocation({
            lat: 0,
            lng: 0,
            address: "Location not detected",
          });
        }
      );
    } else {
      setLocation({
        lat: 0,
        lng: 0,
        address: "Geolocation not supported",
      });
    }
  }, []);

  async function submit(e) {
    e.preventDefault();

    if (!title || !description || !category || !image) {
      alert("⚠️ Please fill in all fields and attach an image.");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("title", title);
      fd.append("description", description);
      fd.append("category", category);
      fd.append("address", location.address);
      fd.append("lat", location.lat);
      fd.append("lng", location.lng);
      fd.append("image", image);

      const res = await createIssue(fd, token);
      setIssues((prev) => [res, ...prev]);
      setTitle("");
      setDescription("");
      setCategory("Road");
      setImage(null);
      alert("✅ Issue reported successfully!");
    } catch (err) {
      console.error("❌ Failed to report issue:", err);
      alert("❌ Failed to report issue. Check your connection.");
    } finally {
      setLoading(false);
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
        <h2>Citizen Dashboard</h2>
        <div className="user-info">
          <span>👤 {user?.name}</span>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <form onSubmit={submit} className="report-form">
        <h3>📢 Report a New Issue</h3>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Issue Title"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the issue"
          required
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="Road">🛣️ Road</option>
          <option value="Electricity">💡 Electricity</option>
          <option value="Sanitation">🚮 Sanitation</option>
          <option value="Waste">🗑️ Waste Management</option>
          <option value="Other">❓ Other</option>
        </select>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <p className="location-info">
          📍 {location.address || "Detecting location..."}
        </p>
        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
          style={{ opacity: loading ? 0.6 : 1 }}
        >
          {loading ? "Reporting..." : "Report Issue"}
        </button>
      </form>

      <h3>🧾 My Reported Issues</h3>
      <div className="issue-list">
        {issues.length === 0 && <p>No issues reported yet.</p>}
        {issues.map((i) => (
          <div key={i._id} className="issue-card">
            <h4>{i.title}</h4>
            <p>{i.description}</p>
            <p>📂 {i.category}</p>
            <p>📍 {i.address}</p>
            <p>
              📊 Status:{" "}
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
              🕒 {new Date(i.createdAt).toLocaleString("en-IN", {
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
          </div>
        ))}
      </div>
    </div>
  );
}

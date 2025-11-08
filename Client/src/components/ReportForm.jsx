// client/src/components/ReportForm.jsx
import React, { useState, useEffect } from "react";
import { createIssue } from "../api/issueApi";
import getLocation from "../utils/location";

export default function ReportForm({ token, onIssueAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Road");
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState({ address: "", lat: null, lng: null });
  const [loadingLocation, setLoadingLocation] = useState(true);

  useEffect(() => {
    let mounted = true;
    getLocation().then((loc) => {
      if (!mounted) return;
      setLocation(loc);
      setLoadingLocation(false);
    });
    return () => (mounted = false);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData();
    form.append("title", title);
    form.append("description", description);
    form.append("category", category);
    form.append("address", location.address);
    if (location.lat) form.append("lat", location.lat);
    if (location.lng) form.append("lng", location.lng);
    if (image) form.append("image", image);

    const issue = await createIssue(form, token);
    onIssueAdded(issue);
    setTitle("");
    setDescription("");
    setImage(null);
  }

  return (
    <form onSubmit={handleSubmit} className="report-form">
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Road</option>
        <option>Electricity</option>
        <option>Sanitation</option>
        <option>Waste</option>
        <option>Other</option>
      </select>
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <p>{loadingLocation ? "Detecting location..." : `Location: ${location.address}`}</p>
      <button type="submit">Submit</button>
    </form>
  );
}

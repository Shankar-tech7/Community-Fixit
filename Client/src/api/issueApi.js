import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api",
});

// ✅ Attach Authorization token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && token !== "undefined" && token !== "null") {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.warn("⚠️ No valid token found in localStorage");
  }
  return config;
});

// Example calls:
export const getMyIssues = () => API.get("/issues/my").then(res => res.data);
export const getAllIssues = () => API.get("/issues/all").then(res => res.data);
export const createIssue = (formData) => API.post("/issues", formData).then(res => res.data);
export const updateStatus = (id, status) => API.put(`/issues/${id}/status`, { status }).then(res => res.data);
export const login = (data) => API.post("/auth/login", data).then(res => res.data);
export const register = (data) => API.post("/auth/register", data).then(res => res.data);

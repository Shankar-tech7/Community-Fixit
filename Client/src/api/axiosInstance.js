import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001", // ✅ Make sure this matches your backend port
  withCredentials: false,
});

export default api;

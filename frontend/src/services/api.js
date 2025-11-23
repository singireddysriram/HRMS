// frontend/src/api.js
import axios from "axios";

// Full backend URL
const api = axios.create({
  baseURL: "http://localhost:5000", // full backend URL
});

// Automatically attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

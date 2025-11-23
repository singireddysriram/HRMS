// src/pages/Login.jsx
import React, { useState } from "react";
import api from "../services/api";  // Axios instance in services folder
import "./Auth.css";                 // CSS in same folder

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/login", form); // backend login route
      const token = res.data.token;

      // Save token in localStorage for authenticated requests
      localStorage.setItem("token", token);

      alert("Login successful!");
      window.location.href = "/employees"; // change to your home/dashboard page
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="email"
            name="email"
            placeholder="Email Address"
            required
            onChange={handleChange}
          />
          <input
            className="auth-input"
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
          />
          <button className="auth-btn" type="submit">
            Login
          </button>
        </form>
        <p className="auth-link">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;

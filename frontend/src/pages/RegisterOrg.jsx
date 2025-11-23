// src/pages/Register.jsx
import React, { useState } from "react";
import api from "../services/api"; // api.js in services
import "./Auth.css";               // CSS in same folder

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    organisation_id: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/auth/register", form); // must match backend
      alert("Registration successful! Please login.");
      window.location.href = "/login";
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="text"
            name="name"
            placeholder="Full Name"
            required
            onChange={handleChange}
          />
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
          <input
            className="auth-input"
            type="number"
            name="organisation_id"
            placeholder="Organisation ID"
            required
            onChange={handleChange}
          />
          <button className="auth-btn" type="submit">Register</button>
        </form>
        <p className="auth-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;

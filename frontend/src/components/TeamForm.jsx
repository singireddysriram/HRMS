// src/components/TeamForm.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";

const TeamForm = ({ onSuccess, editingTeam }) => {
  const [formData, setFormData] = useState({
    name: "",
    department_id: "",
  });

  const [departments, setDepartments] = useState([]);

  const API_URL = "http://localhost:5000/api";

  // Load Departments for dropdown
  const fetchDepartments = async () => {
    try {
      const res = await axios.get(`${API_URL}/departments`);
      setDepartments(res.data);
    } catch (error) {
      console.error("Error loading departments:", error);
    }
  };

  // Prefill editing form
  useEffect(() => {
    if (editingTeam) {
      setFormData({
        name: editingTeam.name || "",
        department_id: editingTeam.department_id || "",
      });
    }
  }, [editingTeam]);

  useEffect(() => {
    fetchDepartments();
  }, []);

  // Handle change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTeam) {
        // Update
        await axios.put(`${API_URL}/teams/${editingTeam.id}`, formData);
      } else {
        // Create
        await axios.post(`${API_URL}/teams`, formData);
      }

      onSuccess(); // refresh list
      setFormData({ name: "", department_id: "" });
    } catch (error) {
      console.error("Error saving team:", error);
    }
  };

  return (
    <div className="card p-3 shadow-sm mt-3">
      <h4>{editingTeam ? "Edit Team" : "Add New Team"}</h4>

      <form onSubmit={handleSubmit}>
        {/* Team Name */}
        <input
          type="text"
          className="form-control mt-2"
          placeholder="Team Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Department Dropdown */}
        <select
          className="form-control mt-2"
          name="department_id"
          value={formData.department_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* Save Button */}
        <button className="btn btn-success mt-3">
          {editingTeam ? "Update Team" : "Create Team"}
        </button>
      </form>
    </div>
  );
};

export default TeamForm;

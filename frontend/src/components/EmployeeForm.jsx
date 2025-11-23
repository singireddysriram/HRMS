// src/components/EmployeeForm.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";

const EmployeeForm = ({ onSuccess, editingEmployee }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    department_id: "",
    team_id: "",
    role: "",
  });

  const [departments, setDepartments] = useState([]);
  const [teams, setTeams] = useState([]);

  const API_URL = "http://localhost:5000/api";

  // Load Departments & Teams
  const fetchDropdownData = async () => {
    try {
      const deptRes = await axios.get(`${API_URL}/departments`);
      const teamRes = await axios.get(`${API_URL}/teams`);

      setDepartments(deptRes.data);
      setTeams(teamRes.data);
    } catch (error) {
      console.error("Error loading dropdown data:", error);
    }
  };

  // Prefill form when editing
  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        name: editingEmployee.name || "",
        email: editingEmployee.email || "",
        mobile: editingEmployee.mobile || "",
        department_id: editingEmployee.department_id || "",
        team_id: editingEmployee.team_id || "",
        role: editingEmployee.role || "",
      });
    }
  }, [editingEmployee]);

  useEffect(() => {
    fetchDropdownData();
  }, []);

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Handler (Add / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingEmployee) {
        // Update
        await axios.put(`${API_URL}/employees/${editingEmployee.id}`, formData);
      } else {
        // Create
        await axios.post(`${API_URL}/employees`, formData);
      }

      onSuccess(); // refresh parent list
      setFormData({
        name: "",
        email: "",
        mobile: "",
        department_id: "",
        team_id: "",
        role: "",
      });
    } catch (error) {
      console.error("Error saving employee:", error);
    }
  };

  return (
    <div className="card p-3 shadow-sm mt-3">
      <h4>{editingEmployee ? "Edit Employee" : "Add Employee"}</h4>

      <form onSubmit={handleSubmit}>

        {/* Employee Name */}
        <input
          type="text"
          name="name"
          className="form-control mt-2"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          className="form-control mt-2"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Mobile */}
        <input
          type="text"
          name="mobile"
          className="form-control mt-2"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          required
        />

        {/* Department Dropdown */}
        <select
          name="department_id"
          className="form-control mt-2"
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

        {/* Team Dropdown */}
        <select
          name="team_id"
          className="form-control mt-2"
          value={formData.team_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Team</option>
          {teams.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        {/* Role */}
        <input
          type="text"
          name="role"
          className="form-control mt-2"
          placeholder="Job Role / Designation"
          value={formData.role}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary mt-3">
          {editingEmployee ? "Update Employee" : "Create Employee"}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;

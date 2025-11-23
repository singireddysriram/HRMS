// src/pages/Teams.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [teamName, setTeamName] = useState("");
  const [editingTeam, setEditingTeam] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/teams";

  // Load all teams
  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTeams(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching teams:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  // Create or Update Team
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTeam) {
        // Update existing team
        await axios.put(`${API_URL}/${editingTeam.id}`, { name: teamName });
        setEditingTeam(null);
      } else {
        // Create team
        await axios.post(API_URL, { name: teamName });
      }

      setTeamName("");
      fetchTeams();
    } catch (error) {
      console.error("Error saving team:", error);
    }
  };

  // Edit Team
  const handleEdit = (team) => {
    setEditingTeam(team);
    setTeamName(team.name);
  };

  // Delete Team
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTeams();
    } catch (error) {
      console.error("Error deleting team:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h1>Teams Management</h1>

      {/* Team Form */}
      <form onSubmit={handleSubmit} className="mt-3">
        <input
          type="text"
          placeholder="Enter Team Name"
          className="form-control"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          required
        />

        <button className="btn btn-primary mt-2">
          {editingTeam ? "Update Team" : "Add Team"}
        </button>

        {editingTeam && (
          <button
            className="btn btn-secondary mt-2 ms-3"
            onClick={() => {
              setEditingTeam(null);
              setTeamName("");
            }}
            type="button"
          >
            Cancel
          </button>
        )}
      </form>

      {/* Team List */}
      <div className="mt-4">
        <h3>Team List</h3>
        {loading ? (
          <p>Loading...</p>
        ) : teams.length === 0 ? (
          <p>No teams available.</p>
        ) : (
          <table className="table table-bordered mt-2">
            <thead>
              <tr>
                <th>ID</th>
                <th>Team Name</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {teams.map((team) => (
                <tr key={team.id}>
                  <td>{team.id}</td>
                  <td>{team.name}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(team)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(team.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Teams;

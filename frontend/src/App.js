import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Employees from "./pages/Employees";
import Teams from "./pages/Teams";


import Register from "./pages/RegisterOrg.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        {/* Protected Routes */}
        <Route
          path="/"
        >
          <Route path="employees" element={<Employees />} />
          <Route path="teams" element={<Teams />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
};

export default App;

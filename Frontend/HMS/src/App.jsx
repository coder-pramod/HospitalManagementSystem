
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import PatientList from "./pages/PatientList";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import Billings from "./pages/Billings";

import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import {
  logoutUser,
  getLoggedInUser
} from "./services/authService";

import "./App.css";
import adminAvatar from "./assets/Avtar.png";

function Placeholder({ title }) {
  return (
    <div className="content-card">
      <h2>{title}</h2>
      <p>This module is not implemented yet.</p>
    </div>
  );
}

// Dashboard Layout
function MainLayout() {

  const navigate = useNavigate();

  const user = getLoggedInUser();

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-layout">

      <Sidebar />

      <div className="main-area">

        <header className="topbar">

          <strong>Hospital Management System</strong>

          <div className="admin-profile">

            <img
              src={adminAvatar}
              alt="Admin Profile"
              className="avatar"
            />

            <span>{user?.fullName || "Admin"}</span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        </header>

        <main className="page-content">

          <Routes>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<PatientList />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/billings" element={<Billings />} />

          </Routes>

        </main>

      </div>

    </div>
  );
}

// Main App
function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route path="/*" element={<MainLayout />} />

        </Route>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaUserInjured,
  FaUserPlus,
  FaNotesMedical,
  FaArrowRight,
  FaCalendarAlt,
  FaHospital,
  FaHeartbeat,
  FaSyncAlt,
  FaUsers,
} from "react-icons/fa";

import { getAllPatients } from "../services/patientService";

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllPatients();
      setPatients(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load patient information.");
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toDateString();

  const registeredToday = patients.filter(
    (patient) =>
      patient.createdDate &&
      new Date(patient.createdDate).toDateString() === today
  ).length;

  const withCondition = patients.filter(
    (patient) => patient.disease?.trim()
  ).length;

  const stats = [
    {
      title: "Total Patients",
      value: patients.length,
      subtitle: "All registered patients",
      icon: <FaUserInjured />,
      color: "blue",
    },
    {
      title: "Registered Today",
      value: registeredToday,
      subtitle: "New patient registrations",
      icon: <FaUserPlus />,
      color: "green",
    },
    {
      title: "Recorded Conditions",
      value: withCondition,
      subtitle: "Patients with conditions",
      icon: <FaNotesMedical />,
      color: "purple",
    },
  ];

  const recentPatients = [...patients]
    .sort(
      (a, b) => (b.patientId ?? 0) - (a.patientId ?? 0)
    )
    .slice(0, 5);

  return (
    <div className="dashboard-page">

      {/* Welcome Header */}

      <div className="dashboard-welcome">
        <div>
          <div className="welcome-label">
            <FaHospital /> HOSPITAL MANAGEMENT
          </div>
          <p>
            Welcome back! Here's what's happening in your hospital today.
          </p>
        </div>

        <div className="dashboard-header-actions">
          <div className="date-badge">
            <FaCalendarAlt />
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>

          <button
            className="refresh-btn"
            onClick={loadPatients}
            disabled={loading}
            title="Refresh dashboard"
          >
            <FaSyncAlt className={loading ? "spin-icon" : ""} />
          </button>
        </div>
      </div>

      {/* Error Message */}

      {error && (
        <div className="error-box">
          {error}
          <button onClick={loadPatients}>Try Again</button>
        </div>
      )}

      {loading ? (
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading hospital dashboard...</p>
        </div>
      ) : (
        <>

          {/* Welcome Banner */}

          <div className="welcome-banner">
            <div className="banner-content">
              <span>YOUR HEALTHCARE OVERVIEW</span>
              <h2>Better Care, Better Health.</h2>
              <p>
                Manage patient records and monitor your hospital
                information from one place.
              </p>

              <Link to="/patients" className="banner-btn">
                Manage Patients <FaArrowRight />
              </Link>
            </div>

            <div className="banner-icon">
              <FaHeartbeat />
            </div>
          </div>

          {/* Statistics */}

          <div className="dashboard-section-heading">
            <div>
              <h2>Hospital Statistics</h2>
              <p>Overview of your patient records</p>
            </div>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>

                <div className="stat-details">
                  <p>{stat.title}</p>
                  <h2>{stat.value.toLocaleString("en-IN")}</h2>
                  <span>{stat.subtitle}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Patients */}

          <div className="content-card recent-patients-card">

            <div className="card-heading">
              <div>
                <div className="section-title">
                  <FaUsers />
                  <h2>Recent Patients</h2>
                </div>

                <p>Latest registered patient records</p>
              </div>

              <Link to="/patients" className="view-link">
                View All <FaArrowRight />
              </Link>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Patient ID</th>
                    <th>Patient Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Mobile Number</th>
                    <th>Condition</th>
                  </tr>
                </thead>

                <tbody>
                  {recentPatients.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        <FaUserInjured />
                        <p>No patient records available</p>
                      </td>
                    </tr>
                  ) : (
                    recentPatients.map((patient) => (
                      <tr key={patient.patientId}>
                        <td>
                          <span className="patient-id">
                            #{patient.patientId}
                          </span>
                        </td>

                        <td>
                          <div className="patient-info">
                            <div className="patient-avatar">
                              {patient.patientName?.charAt(0)?.toUpperCase() || "P"}
                            </div>

                            <span className="patient-name">
                              {patient.patientName}
                            </span>
                          </div>
                        </td>

                        <td>{patient.age} yrs</td>

                        <td>{patient.gender}</td>

                        <td>{patient.mobileNumber}</td>

                        <td>
                          <span className="condition-badge">
                            {patient.disease?.trim() || "Not recorded"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              Showing {recentPatients.length} of {patients.length} patients
            </div>

          </div>

        </>
      )}
    </div>
  );
}

export default Dashboard;

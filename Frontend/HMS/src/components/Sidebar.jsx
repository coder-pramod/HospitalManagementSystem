
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaTachometerAlt,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaFileInvoiceDollar,
  FaSignOutAlt,
  FaUserCircle
} from "react-icons/fa";

import {
  logoutUser,
  getLoggedInUser
} from "../services/authService";

const menuItems = [
  { path: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
  { path: "/patients", label: "Patients", icon: <FaUserInjured /> },
  { path: "/doctors", label: "Doctors", icon: <FaUserMd /> },
  { path: "/appointments", label: "Appointments", icon: <FaCalendarCheck /> },
  { path: "/billings", label: "Billings", icon: <FaFileInvoiceDollar /> },
];

function Sidebar() {

  const navigate = useNavigate();

  const user = getLoggedInUser();

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-mark">
          <span>✚</span>
        </div>
        <span>MediCare HMS</span>
      </div>

      {/* Logged In User */}
      {/* <div className="sidebar-user">
        <div className="sidebar-user-icon">
          <FaUserCircle />
        </div>

        <div className="sidebar-user-info">
          <strong>{user?.fullName || "Admin"}</strong>
          <span>{user?.role || "Administrator"}</span>
        </div>
      </div> */}

      <div className="sidebar-section">MAIN MENU</div>

      {/* Navigation */}
      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div>Hospital Management System</div>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;

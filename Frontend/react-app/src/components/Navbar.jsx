import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);

  // 🔹 Fetch profile to get role
  useEffect(() => {
    api
      .get("/profile")
      .then((res) => setUserRole(res.data.role))
      .catch(() => navigate("/login"));
  }, []);

  const logout = async () => {
    await api.post("/logout");
    navigate("/login");
  };
  const linkStyle = {
    color: "#fff",
    marginRight: 15,
    textDecoration: "none",
    padding: "5px 10px",
    borderRadius: 5,
    transition: "0.2s",
  };

  const linkHover = {
    backgroundColor: "#555",
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        width: "100%",
        background: "#333",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        zIndex: 1000,
      }}
    >
      {/* Logo / App Name */}
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        EVPlugShare
      </h2>

      {/* Navigation Tabs */}
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "#fff" }} className="nav-link">
          Home
        </Link>
        <Link to="/add-station" style={{ color: "#fff" }}>
          Add Station
        </Link>
        <Link to="/nearby" style={{ color: "#fff" }}>
          Nearby
        </Link>
        <Link to="/my-stations" style={{ color: "#fff" }}>
          My Stations
        </Link>
        <Link to="/profile" style={{ color: "#fff" }}>
          Profile
        </Link>

        {/* Conditional Admin Dashboard */}
        {userRole === "admin" && (
          <Link to="/admin" style={{ color: "#fff" }}>
            Admin Dashboard
          </Link>
        )}
      </div>

      {/* Logout Button */}
      <button
        onClick={logout}
        style={{
          padding: "5px 10px",
          background: "#f44336",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </nav>
  );
}

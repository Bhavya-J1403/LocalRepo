import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useState, useEffect } from "react";


export default function Navbar() {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    api
      .get("/auth/profile") // use correct route from your backend
      .then((res) => setUserRole(res.data.role))
      .catch(() => navigate("/login"));
  }, [navigate]);

  const logout = async () => {
    await api.post("/auth/logout"); // adjust if needed
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        ⚡ EVPlugShare
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/add-station" className="nav-link">Add Station</Link>
        <Link to="/nearby" className="nav-link">Nearby</Link>
        <Link to="/stations" className="nav-link">My Stations</Link>
        <Link to="/profile" className="nav-link">Profile</Link>
        <Link to="/carbon" className="nav-link">Carbon Dashboard</Link>
        {userRole === "admin" && (
          <Link to="/admin" className="nav-link admin-link">Admin</Link>
        )}
      </div>
      <button className="logout-btn" onClick={logout}>Logout</button>
    </nav>
  );
}

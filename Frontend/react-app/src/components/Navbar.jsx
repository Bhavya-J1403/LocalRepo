import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await api.get("/profile"); // cookie sent automatically
      setIsLoggedIn(true);
      setUserRole(res.data.role);
    } catch {
      setIsLoggedIn(false);
      setUserRole(null);
    }
  };

  const logout = async () => {
    await api.post("/logout"); // optional backend logout
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setUserRole(null);
    navigate("/login");
  };

  const becomeOwner = async () => {
    try {
      const res = await api.post("/become-owner");
      setUserRole(res.data.role);
      localStorage.setItem("role", res.data.role);
      alert("You are now an Owner!");
      navigate("/add-station");
    } catch {
      alert("Failed to upgrade role");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        ⚡ EVPlugShare
      </div>

      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>

        
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/nearby" className="nav-link">Nearby</Link>
            <Link to="/stations" className="nav-link">My Stations</Link>
            <Link to="/profile" className="nav-link">Profile</Link>
            <Link to="/carbon" className="nav-link">Carbon</Link>

            {userRole === "owner" && (
              <Link to="/add-station" className="nav-link">Add Station</Link>
            )}

            {userRole === "user" && (
              <button className="become-owner-btn" onClick={becomeOwner}>
                Become Owner
              </button>
            )}

            {userRole === "admin" && (
              <Link to="/admin" className="nav-link admin-link">Admin</Link>
            )}
          
      </div>

      <div className="navbar-actions">
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        ) : (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

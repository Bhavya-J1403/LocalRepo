import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { GoogleMap, Marker, LoadScript } from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "250px",
  borderRadius: 12,
  marginTop: 10,
}
export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const navigate = useNavigate();
  const [selectedStation, setSelectedStation] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        setUser(res.data);
        setFormData({ name: res.data.name, email: res.data.email });
      } catch (err) {
        console.error(err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await api.put("/profile", formData); // implement backend update
      setUser({ ...user, ...formData });
      setEditMode(false);
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading profile...</h2>;
  }

  if (!user) {
    return <h2 style={{ textAlign: "center" }}>User not found</h2>;
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 20 }}>
      {/* USER INFO */}
      <div
        style={{
          background: "#fff",
          padding: 30,
          borderRadius: 14,
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
          marginBottom: 30,
        }}
      >
        <h2 style={{ marginBottom: 20 }}>My Profile</h2>

        {editMode ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
            />
            <button onClick={handleSave} style={btnStyle}>
              Save
            </button>
            <button onClick={() => setEditMode(false)} style={btnSecondary}>
              Cancel
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={infoRowStyle}>
              <strong>Name:</strong>
              <span>{user.name}</span>
            </div>
            <div style={infoRowStyle}>
              <strong>Email:</strong>
              <span>{user.email}</span>
            </div>
            {user.role && (
              <div style={infoRowStyle}>
                <strong>Role:</strong>
                <span>{user.role}</span>
              </div>
            )}

            <div style={{ marginTop: 20 }}>
              <button onClick={() => setEditMode(true)} style={btnStyle}>
                Edit Profile
              </button>

              {!user.isOwner && (
                <button
                  onClick={() => alert("Request sent to become station owner!")}
                  style={{ ...btnStyle, background: "#2e7d32", marginLeft: 12 }}
                >
                  Become Owner
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* USER BOOKED STATIONS */}
      <div style={{ marginBottom: 30 }}>
        <h3>My Booked Stations</h3>
        {user.bookings && user.bookings.length > 0 ? (
          <div style={cardGridStyle}>
            {user.bookings.map((b) => (
              <div key={b._id} style={stationCardStyle}>
                <h4>{b.station.name}</h4>
                <p>{b.station.address}</p>
                <p>Booked Slots: {b.slots}</p>
                <p>Date: {new Date(b.date).toLocaleString()}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>You have no bookings yet.</p>
        )}
      </div>

      {/* USER OWNED STATIONS */}
      {user.isOwner && (
        <div>
          <h3>Stations I Own</h3>
          {user.ownedStations && user.ownedStations.length > 0 ? (
            <div style={cardGridStyle}>
              {user.ownedStations.map((s) => (
                <div key={s._id} style={stationCardStyle}>
                  <h4>{s.name}</h4>
                  <p>{s.address}</p>
                  <p>🔌 {s.chargerType} • {s.power}kW</p>
                  <p>💰 ₹{s.price}/kWh</p>
                  <p>Slots: {s.availableSlots}/{s.totalSlots}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>You haven’t added any stations yet.</p>
          )}
        </div>
      )}
    </div>
  );
}

// Styles
const infoRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 15px",
  background: "#f9f9f9",
  borderRadius: 8,
};

const inputStyle = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ccc",
};

const btnStyle = {
  padding: "10px 20px",
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
};

const btnSecondary = {
  padding: "10px 20px",
  background: "#eee",
  color: "#333",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
};

const cardGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: 16,
  marginTop: 12,
};

const stationCardStyle = {
  background: "#fff",
  padding: 16,
  borderRadius: 14,
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/auth/stations")
      .then((res) => setStations(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredStations = stations.filter((station) =>
    station.address?.toLowerCase().includes(search.toLowerCase()) ||
    station.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="stations-page">
      <h1 className="page-title">⚡ EV Charging Stations</h1>

      <input
        type="text"
        placeholder="Search by place or station name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <div className="stations-container">
        {filteredStations.length > 0 ? (
          filteredStations.map((station) => (
            <div key={station._id} className="station-card">

              {/* 🏢 Station name */}
              <h2 className="station-name">{station.name}</h2>

             {/* 👤 Owner profile section */}
{station.owner && (
  <div className="owner-section">
    <span className="owner-name">
      {station.owner.name}
    </span>
  </div>
)}


              <p><strong>📍 Address:</strong> {station.address || "N/A"}</p>
              <p><strong>🔌 Charger Type:</strong> {station.chargerType || "N/A"}</p>
              <p><strong>⚡ Power:</strong> {station.power ? `${station.power} kW` : "N/A"}</p>
              <p><strong>💰 Price:</strong> {station.price ? `₹${station.price}/kWh` : "N/A"}</p>
              <p><strong>🅿️ Available Slots:</strong> {station.availableSlots || "N/A"}</p>
              <p><strong>⭐ Rating:</strong> {station.rating || "N/A"}</p>

              <button
                className="book-btn"
                onClick={() => navigate(`/booking/${station._id}`)}
              >
                Book Now
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No stations found.</p>
        )}
      </div>
    </div>
  );
}

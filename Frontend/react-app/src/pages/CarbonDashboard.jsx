import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CarbonDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCarbonData = async () => {
      try {
        const res = await api.get("/carbon/dashboard");
        setData(res.data);
      } catch (err) {
        console.error("Failed to load carbon data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCarbonData();
  }, []);

  if (loading) return <p className="center">Loading carbon impact...</p>;
  if (!data) return <p className="center">No data available</p>;

  return (
    <div className="carbon-page">
      <h2>🌱 Your Carbon Impact</h2>

      <div className="carbon-cards">
        <div className="carbon-card">
          <h3>CO₂ Saved</h3>
          <p className="highlight">{data.totalSaved} kg</p>
          <span>Compared to petrol vehicles</span>
        </div>

        <div className="carbon-card">
          <h3>Energy Used</h3>
          <p className="highlight">{data.totalEnergy} kWh</p>
          <span>Total EV charging</span>
        </div>

        <div className="carbon-card">
          <h3>Charging Sessions</h3>
          <p className="highlight">{data.bookingsCount}</p>
          <span>Successful bookings</span>
        </div>
      </div>

      <div className="carbon-note">
        🌍 Thanks for choosing electric. You’re helping build a cleaner future.
      </div>
    </div>
  );
}

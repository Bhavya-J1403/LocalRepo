import { useEffect, useState } from "react";
import axios from "axios";

export default function CarbonDashboard() {
  const [aqi, setAqi] = useState(null);
  const [carbon, setCarbon] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = "43f98cb72df01902f38d88e9e5b01ded"; // 🔑 put your OpenWeather API key

  useEffect(() => {
    const fetchData = async () => {
      try {
        const lat = 28.6139; // Delhi (change if needed)
        const lon = 77.2090;

        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
        );
        console.log(res.data);

        const data = res.data.list[0];

        setAqi(data.main.aqi);
        setCarbon({
          co: data.components.co,
          no2: data.components.no2,
          o3: data.components.o3,
        });

      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>;
  }

  if (!aqi || !carbon) {
    return <p style={{ textAlign: "center", marginTop: "40px" }}>No data available</p>;
  }

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">
        🌍 Live Air & Carbon Dashboard
      </h2>

      {/* AQI Section */}
      <div className="aqi-card">
        <h3>AQI Level</h3>
        <p className={`aqi-value ${getAqiClass(aqi)}`}>
          {aqi}
        </p>
        <p className="aqi-label">
          {getAqiLabel(aqi)}
        </p>
      </div>

      {/* Carbon Data */}
      <div className="card-grid">
        <Card title="CO Level" value={`${carbon.co} μg/m³`} />
        <Card title="NO₂ Level" value={`${carbon.no2} μg/m³`} />
        <Card title="O₃ Level" value={`${carbon.o3} μg/m³`} />
      </div>
    </div>
  );
}

/* Reusable Card */
function Card({ title, value }) {
  return (
    <div className="card">
      <h4 className="card-title">{title}</h4>
      <p className="card-value">{value}</p>
    </div>
  );
}

/* AQI Label */
function getAqiLabel(aqi) {
  switch (aqi) {
    case 1: return "Good 😊";
    case 2: return "Fair 🙂";
    case 3: return "Moderate 😐";
    case 4: return "Poor 😷";
    case 5: return "Very Poor ☠️";
    default: return "Unknown";
  }
}

/* AQI Color Class */
function getAqiClass(aqi) {
  switch (aqi) {
    case 1: return "good";
    case 2: return "fair";
    case 3: return "moderate";
    case 4: return "poor";
    case 5: return "very-poor";
    default: return "";
  }
}
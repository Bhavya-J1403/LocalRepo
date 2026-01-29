import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [stations, setStations] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 1️⃣ Get user location (non-blocking)
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        console.log("Location not allowed. Distances will be hidden.");
      }
    );
  }, []);

  // 2️⃣ Load stations from backend
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const res = await api.get("auth/stations");

        const updated = res.data.map((s) => {
          if (!userLocation) return { ...s, distance: null };

          return {
            ...s,
            distance: getDistance(
              userLocation.lat,
              userLocation.lng,
              s.location.coordinates[1],
              s.location.coordinates[0]
            ).toFixed(2),
          };
        });

        // Sort nearest first if distance exists
        updated.sort((a, b) => (a.distance || 999) - (b.distance || 999));

        setStations(updated);
      } catch (err) {
        console.error(err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, [userLocation]); // ✅ wait until userLocation is available

  // 3️⃣ Display loading
  if (loading) return <h2 style={{ textAlign: "center" }}>Loading stations...</h2>;

  // 4️⃣ No stations fallback
  if (!stations || stations.length === 0) return <h2 style={{ textAlign: "center" }}>No stations found</h2>;
  console.log(stations, userLocation, loading);
  // 5️⃣ Render station cards
  return (
    <div style={{ padding: 20 }}>
      <h2>Nearby Charging Stations</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        {stations.map((s) => (
          <div
            key={s._id}
            style={{
              background: "#fff",
              padding: 16,
              borderRadius: 14,
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
              cursor: "pointer",
            }}
          >
            <h3>{s.name}</h3>
            <p>{s.address}</p>
            {s.distance && <p>📍 {s.distance} km away</p>}
            <p>🔌 {s.chargerType} • {s.power}kW</p>
            <p>💰 ₹{s.price}/kWh</p>
            <p>Slots: {s.availableSlots}/{s.totalSlots}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Haversine formula to calculate distance in km
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

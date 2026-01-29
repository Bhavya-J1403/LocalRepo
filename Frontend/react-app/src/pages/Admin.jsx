import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stations, setStations] = useState([]);

  // Check if user is admin
  useEffect(() => {
    api
      .get("/profile")
      .then((res) => {
        if (res.data.role !== "admin") {
          navigate("/"); // redirect non-admin users
        } else {
          loadStations();
        }
      })
      .catch(() => navigate("/login"));
  }, []);

  const loadStations = async () => {
    try {
      const res = await api.get("/stations"); // fetch all stations
      setStations(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const approveStation = async (id) => {
    try {
      await api.put(`/stations/${id}/approve`);
      loadStations();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <h2>Loading admin panel...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Dashboard</h1>
      <h3>Approve Pending Stations</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Name</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Approved</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {stations.map((s) => (
            <tr key={s._id}>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>{s.name}</td>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>
                {s.isApproved ? "✅" : "❌"}
              </td>
              <td style={{ border: "1px solid #ddd", padding: 8 }}>
                {!s.isApproved && (
                  <button
                    onClick={() => approveStation(s._id)}
                    style={{
                      padding: "5px 10px",
                      background: "#4CAF50",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

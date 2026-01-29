// import { useState, useEffect } from "react";
// import api from "../api/axios";
// import "../index.css";

// export default function Stations() {
//   const [stations, setStations] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.get("auth/stations")
//       .then((res) => {
//         console.log("Stations from backend:", res.data);
//         setStations(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p className="loading">Loading stations...</p>;

//   return (
//     <div className="stations-container">
//       {stations.length === 0 ? (
//         <p>No stations found.</p>
//       ) : (
//         stations.map((station) => (
//           <div className="station-card" key={station._id}>
//             <h2>{station.name}</h2>
//             {station.address && <p><strong>Address:</strong> {station.address}</p>}
//             {station.location?.lat && station.location?.lng && (
//               <p>
//                 <strong>Location:</strong> {station.location.lat}, {station.location.lng}
//               </p>
//             )}
//             {station.totalSlots !== undefined && (
//               <p><strong>Total Slots:</strong> {station.totalSlots}</p>
//             )}
//             {station.availableSlots !== undefined && (
//               <p><strong>Available Slots:</strong> {station.availableSlots}</p>
//             )}
//             {station.chargerType && <p><strong>Charger:</strong> {station.chargerType}</p>}
//             {station.price !== undefined && <p><strong>Price:</strong> ${station.price}</p>}
//             {station.rating !== undefined && <p><strong>Rating:</strong> {station.rating} ⭐</p>}
//             <p><strong>Status:</strong> {station.isActive ? "Active" : "Inactive"}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
//import "./Stations.css"; // Make sure this file exists

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/auth/stations") // Adjust if needed
      .then((res) => setStations(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredStations = stations.filter((station) =>
    station.address?.toLowerCase().includes(search.toLowerCase()) ||
    station.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="stations-page">
      <h1>EV Charging Stations</h1>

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
              <h2>{station.name}</h2>
              <p><strong>Address:</strong> {station.address || "N/A"}</p>
              <p><strong>Charger Type:</strong> {station.chargerType || "N/A"}</p>
              <p><strong>Power:</strong> {station.power ? station.power + " kW" : "N/A"}</p>
              <p><strong>Price:</strong> {station.price ? "₹" + station.price + "/kWh" : "N/A"}</p>
              <p><strong>Available Slots:</strong> {station.availableSlots || "N/A"}</p>
              <p><strong>Rating:</strong> {station.rating || "N/A"} ⭐</p>
              <button
                className="book-btn"
                onClick={() => navigate(`/booking/${station._id}`)}
              >
                Book
              </button>
            </div>
          ))
        ) : (
          <p>No stations found.</p>
        )}
      </div>
    </div>
  );
}

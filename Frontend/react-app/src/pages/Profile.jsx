// import { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import Feedback from "./Feedback";

// export default function Profile() {
//   const [user, setUser] = useState(null);
//   const [file, setFile] = useState(null);
//   const inputRef = useRef(null);
//   const navigate = useNavigate();

//   const fetchProfile = async () => {
//     try {
//       const res = await api.get("/auth/profile");
//       setUser(res.data);
//     } catch {
//       navigate("/login");
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const handleFileChange = async (e) => {
//     const selectedFile = e.target.files[0];
//     if (!selectedFile) return;

//     setFile(selectedFile);

//     // auto upload immediately
//     const formData = new FormData();
//     formData.append("profileImage", selectedFile);

//     try {
//       const res = await api.put("/user/profile-picture", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       // ✅ Stick the new image in user state
//       setUser(res.data);
//       setFile(null); // reset
//     } catch (err) {
//       console.error(err);
//       alert("Upload failed");
//     }
//   };

//   if (!user) return <h2>Loading...</h2>;

//   return (
//     <div className="profile-page">
//       <h2> My Profile</h2>

//       <div className="profile-header">
//         <img
//           src={user.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
//           alt={user.name}
//           className="profile-avatar"
//           onClick={() => inputRef.current.click()}
//         />

//         <input
//           type="file"
//           accept="image/*"
//           ref={inputRef}
//           style={{ display: "none" }}
//           onChange={handleFileChange}
//         />

//         <div className="profile-details">
//           <p><b>Name:</b> {user.name}</p>
//           <p><b>Email:</b> {user.email}</p>
//         </div>
//       </div>

//       <h3>📌 My Bookings</h3>

//       {user.bookings?.length > 0 ? (
//         user.bookings.map((b) => (
//           <div key={b._id} className="booking-card">
//             <p><b>Station:</b> {b.station?.name}</p>
//             <p><b>Date:</b> {new Date(b.slotTime).toLocaleString()}</p>
//             <p><b>Status:</b> {b.status}</p>
//             <p><b>Amount:</b> ₹{b.price}</p>

//             {b.paymentStatus === "paid" && !b.feedback && (
//               <Feedback bookingId={b._id} onSubmitted={fetchProfile} />
//             )}
//           </div>
//         ))
//       ) : (
//         <p>No bookings yet.</p>
//       )}
//     </div>
//   );
// }


import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Feedback from "./Feedback";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [file, setFile] = useState(null);
  const [isOwner, setIsOwner] = useState(false);

  const [stationData, setStationData] = useState({
    name: "",
    address: "",
    chargerType: "AC",
    power: "",
    price: "",
    totalSlots: "",
    latitude: "",
    longitude: ""
  });

  const inputRef = useRef(null);
  const navigate = useNavigate();

  // 🔹 Fetch Profile
  const fetchProfile = async () => {
    try {
      const res = await api.get("/auth/profile");
      setUser(res.data);
      setIsOwner(res.data.role === "owner"); // ✅ role check
    } catch {
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // 🔹 Upload Profile Image
  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    const formData = new FormData();
    formData.append("profileImage", selectedFile);

    try {
      const res = await api.put("/user/profile-picture", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setUser(res.data);
      setFile(null);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // 🔹 Become Owner
  const becomeOwner = async () => {
    try {
      await api.post("/auth/become-owner");
      alert("You are now an owner!");
      fetchProfile();
    } catch (err) {
      console.error(err);
      alert("Error becoming owner");
    }
  };

  // 🔹 Handle Form Input
  const handleChange = (e) => {
    setStationData({
      ...stationData,
      [e.target.name]: e.target.value
    });
  };

  // 🔹 Add Station
  const addStation = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/stations", {
        ...stationData,
        power: Number(stationData.power),
        price: Number(stationData.price),
        totalSlots: Number(stationData.totalSlots),
        location: {
          type: "Point",
          coordinates: [
            Number(stationData.longitude),
            Number(stationData.latitude)
          ]
        }
      });

      alert("Station added successfully!");

      setStationData({
        name: "",
        address: "",
        chargerType: "AC",
        power: "",
        price: "",
        totalSlots: "",
        latitude: "",
        longitude: ""
      });

    } catch (err) {
      console.error(err);
      alert("Error adding station");
    }
  };

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="profile-page">
      <h2>My Profile</h2>

      {/* 🔹 Profile Section */}
      <div className="profile-header">
        <img
          src={
            user.profileImage ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt={user.name}
          className="profile-avatar"
          onClick={() => inputRef.current.click()}
        />

        <input
          type="file"
          accept="image/*"
          ref={inputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <div className="profile-details">
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Role:</b> {user.role}</p>
        </div>
      </div>

      {/* 🔘 Become Owner */}
      {!isOwner && (
        <button onClick={becomeOwner} className="owner-btn">
          Become Owner
        </button>
      )}

      {/* 🏢 Add Station Form */}
      {isOwner && (
        <div className="add-station">
          <h3>Add Your Station</h3>

          <form onSubmit={addStation}>
            <input
              name="name"
              placeholder="Station Name"
              value={stationData.name}
              onChange={handleChange}
              required
            />

            <input
              name="address"
              placeholder="Address"
              value={stationData.address}
              onChange={handleChange}
              required
            />

            <select
              name="chargerType"
              value={stationData.chargerType}
              onChange={handleChange}
            >
              <option value="AC">AC</option>
              <option value="DC">DC</option>
              <option value="DC Fast">DC Fast</option>
            </select>

            <input
              name="power"
              placeholder="Power (kW)"
              value={stationData.power}
              onChange={handleChange}
              required
            />

            <input
              name="price"
              placeholder="Price (₹/kWh)"
              value={stationData.price}
              onChange={handleChange}
              required
            />

            <input
              name="totalSlots"
              placeholder="Total Slots"
              value={stationData.totalSlots}
              onChange={handleChange}
              required
            />

            <input
              name="latitude"
              placeholder="Latitude"
              value={stationData.latitude}
              onChange={handleChange}
              required
            />

            <input
              name="longitude"
              placeholder="Longitude"
              value={stationData.longitude}
              onChange={handleChange}
              required
            />

            <button type="submit">Add Station</button>
          </form>
        </div>
      )}

      {/* 📌 Bookings */}
      <h3>My Bookings</h3>

      {user.bookings?.length > 0 ? (
        user.bookings.map((b) => (
          <div key={b._id} className="booking-card">
            <p><b>Station:</b> {b.station?.name}</p>
            <p><b>Date:</b> {new Date(b.slotTime).toLocaleString()}</p>
            <p><b>Status:</b> {b.status}</p>
            <p><b>Amount:</b> ₹{b.price}</p>

            {b.paymentStatus === "paid" && !b.feedback && (
              <Feedback bookingId={b._id} onSubmitted={fetchProfile} />
            )}
          </div>
        ))
      ) : (
        <p>No bookings yet.</p>
      )}
    </div>
  );
}
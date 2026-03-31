// pages/Profile.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Feedback from "./Feedback";
export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/auth/profile")
      .then(res => setUser(res.data))
      .catch(() => navigate("/login"));
  }, [navigate]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="profile-page">
      <h2>👤 My Profile</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

      <h3>📌 My Bookings</h3>

      {user.bookings && user.bookings.length > 0 ? (
  user.bookings.map((b) => (
    <div key={b._id} className="booking-card">
      <p><b>Station:</b> {b.station?.name}</p>
      <p><b>Date:</b> {new Date(b.slotTime).toLocaleString()}</p>
      <p><b>Status:</b> {b.status}</p>
      <p><b>Amount:</b> ₹{b.price}</p>

      {/* Show feedback component only if payment is done and no feedback yet */}
        {b.paymentStatus === "paid" && !b.feedback && (
          <Feedback bookingId={b._id} onSubmitted={() => fetchProfile()} />
        )}
    </div>
  ))
) : (
  <p>No bookings yet.</p>
)}

    </div>
  );
}

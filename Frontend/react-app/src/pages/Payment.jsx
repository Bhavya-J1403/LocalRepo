import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useState } from "react";


export default function Payment() {
  const location = useLocation();
  const nav = useNavigate();
  const { bookingId, date, time, day, price, stationName } = location.state || {};
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    if (!bookingId) return alert("No booking ID found!");

    try {
      setLoading(true);
      const res = await api.post(`/payment/${bookingId}`);
      console.log("Payment response:", res.data);
      setPaid(true);
      alert("Payment Successful!");
    } catch (err) {
      console.error("Payment failed:", err.response?.data);
      alert("Payment Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!bookingId) {
    return (
      <div className="payment-container">
        <p className="no-booking-msg">No booking information found.</p>
        <button className="btn go-back" onClick={() => nav("/stations")}>
          Go to Stations
        </button>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h1 className="payment-title">💳 Payment</h1>

        <div className="booking-info">
          {stationName && <p><strong>Station:</strong> {stationName}</p>}
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Time:</strong> {time}</p>
          <p><strong>Day:</strong> {day}</p>
          <p><strong>Amount:</strong> ₹{price || 100}</p>
        </div>

        <button
          onClick={pay}
          disabled={paid || loading}
          className={`btn pay-btn ${paid ? "paid" : loading ? "loading" : ""}`}
        >
          {paid ? "Paid ✅" : loading ? "Processing..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}

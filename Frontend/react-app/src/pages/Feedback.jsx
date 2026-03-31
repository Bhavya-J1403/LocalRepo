import { useState } from "react";
import api from "../api/axios";

export default function Feedback({ bookingId, onSubmitted }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!rating) return alert("Please select a rating");
    try {
      setLoading(true);
      await api.post("/feedback", { bookingId, rating, comment });
      alert("Feedback submitted! Thank you 😊");
      setRating(0);
      setComment("");
      if (onSubmitted) onSubmitted(); // optional callback
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-card">
      <h3>Rate your experience</h3>
      <div className="stars">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={i <= rating ? "star filled" : "star"}
            onClick={() => setRating(i)}
          >
            ★
          </span>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Optional comment..."
      />
      <button onClick={submit} disabled={loading}>
        {loading ? "Submitting..." : "Submit Feedback"}
      </button>
    </div>
  );
}

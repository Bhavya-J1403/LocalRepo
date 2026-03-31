import { useState } from "react";
import api from "../api/axios";

export default function Feedback({ bookingId, onSubmitted }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false); // NEW

  const submit = async () => {
    if (!rating) return alert("Please select a rating");

    try {
      setLoading(true);
      await api.post("/feedback", { bookingId, rating, comment });

      setSubmitted(true);        // hide form
      onSubmitted && onSubmitted(); // refresh parent if provided
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  // If submitted → show thank you message
  if (submitted) {
    return (
      <div className="feedback-card">
        <h4>Thank you for your feedback! 🎉</h4>
      </div>
    );
  }

  return (
    <div className="feedback-card">
      <h4>Rate this station</h4>

      <div className="star-rating">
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
        placeholder="Optional comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button onClick={submit} disabled={loading}>
        {loading ? "Submitting..." : "Submit Feedback"}
      </button>
    </div>
  );
}

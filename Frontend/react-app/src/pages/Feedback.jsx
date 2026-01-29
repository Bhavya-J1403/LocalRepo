import api from "../api/axios";
import { useState } from "react";

export default function Feedback() {
  const [rating, setRating] = useState(5);

  const submit = () => {
    api.post("/feedback", { rating });
  };

  return (
    <>
      <input type="number" onChange={e=>setRating(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </>
  );
}

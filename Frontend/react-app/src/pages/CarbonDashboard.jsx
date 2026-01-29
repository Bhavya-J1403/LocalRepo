import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CarbonDashboard() {
  const [carbon, setCarbon] = useState(0);

  useEffect(() => {
    api.get("/carbon").then(res => setCarbon(res.data.saved));
  }, []);

  return <h2>CO₂ Saved: {carbon} kg</h2>;
}

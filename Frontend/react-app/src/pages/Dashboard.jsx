import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/charging/insights").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Battery Health: {data.health}%</h2>
      <h2>Energy Used: {data.units} kWh</h2>
    </div>
  );
}

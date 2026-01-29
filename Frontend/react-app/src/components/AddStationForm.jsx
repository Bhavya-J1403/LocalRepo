import { useState } from "react";
import api from "../api/axios";

export default function AddStationForm({ reload }) {
  const [name, setName] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/stations", {
      name,
      location: {
        type: "Point",
        coordinates: [Number(lng), Number(lat)],
      },
    });

    reload();
    setName("");
    setLat("");
    setLng("");
  };

  return (
    <form onSubmit={submit} style={{ padding: 10 }}>
      <input placeholder="Station name" onChange={e => setName(e.target.value)} />
      <input placeholder="Latitude" onChange={e => setLat(e.target.value)} />
      <input placeholder="Longitude" onChange={e => setLng(e.target.value)} />
      <button>Add Station</button>
    </form>
  );
}

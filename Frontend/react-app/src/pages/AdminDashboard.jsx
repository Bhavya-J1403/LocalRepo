import api from "../api/axios";

export default function AdminDashboard() {
  const addStation = () => {
    api.post("/admin/station", { name: "New Station" });
  };

  return <button onClick={addStation}>Add Station</button>;
}

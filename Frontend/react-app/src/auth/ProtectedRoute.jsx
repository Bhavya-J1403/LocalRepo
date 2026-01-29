import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/axios";

export default function ProtectedRoute({ children }) {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    // Check access by calling a protected endpoint
    api.get("auth/check") // any protected route works
      .then(() => setAuth(true))
      .catch(() => setAuth(false));
  }, []);

  if (auth === null) return <p className="text-center mt-20">Loading...</p>;
  return auth ? children : <Navigate to="/login" />;
}

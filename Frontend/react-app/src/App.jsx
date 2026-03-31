import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";
import './index.css';
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Stations from "./pages/Stations";
import SlotBooking from "./pages/SlotBooking";
import Payment from "./pages/Payment";
import Dashboard from "./pages/Dashboard";
import Feedback from "./pages/Feedback";
import CarbonDashboard from "./pages/CarbonDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";


export default function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected */}
      <Route
        path="/stations"
        element={
          <ProtectedRoute>
            <Stations />
          </ProtectedRoute> 
        }
      />

      <Route
        path="/booking/:stationId"
        element={
          <ProtectedRoute>
            <SlotBooking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment/:bookingId"
        element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/feedback"
        element={
          <ProtectedRoute>
            <Feedback />
          </ProtectedRoute>
        }
      />

      <Route
        path="/carbon"
        element={
          <ProtectedRoute>
            <CarbonDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/profile" element={<Profile />} />
    </Routes>
    </>
  );
}

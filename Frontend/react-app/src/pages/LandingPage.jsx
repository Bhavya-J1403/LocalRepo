import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";


export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Floating Orbs */}
      <motion.div
        className="orb orb-purple"
        animate={{ scale: [1, 1.4, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="orb orb-pink"
        animate={{ scale: [1, 1.3, 1], rotate: [360, 180, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
      />

      {/* Glass Card */}
      <div className="content glass">
        <h1 className="title">⚡ EV Charging Hub</h1>

        <p className="subtitle">
          Find, book, and manage EV charging stations effortlessly — anytime,
          anywhere.
        </p>

        {/* Feature Highlights */}
        <div className="features">
          <div className="feature">
            🔌 <span>Locate nearby charging stations in real-time</span>
          </div>
          <div className="feature">
            ⚡ <span>Fast & secure charging sessions</span>
          </div>
          <div className="feature">
            💳 <span>Easy payments and session history</span>
          </div>
          <div className="feature">
            🌍 <span>Supporting a greener, cleaner future</span>
          </div>
        </div>

        <div className="btn-group">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/login")}
            className="btn neon purple"
          >
            Login
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/register")}
            className="btn neon pink"
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </div>
  );
}

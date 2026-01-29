// import { useNavigate } from "react-router-dom";

// export default function LandingPage() {
//   const nav = useNavigate();

//   return (
//     <div className="min-h-screen bg-gradient-to-r from-green-400 to-blue-600 flex flex-col items-center justify-center text-white">
//       <h1 className="text-5xl font-bold mb-6">EV PlugShare</h1>
//       <p className="mb-10 text-lg">Smart EV Charging Platform</p>

//       <div className="space-x-4">
//         <button onClick={() => nav("/login")}
//           className="px-6 py-3 bg-black rounded-lg">
//           Login
//         </button>
//         <button onClick={() => nav("/register")}
//           className="px-6 py-3 bg-white text-black rounded-lg">
//           Register
//         </button>
//       </div>
//     </div>
//   );
// }
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-purple-600 via-pink-500 to-red-400 overflow-hidden">
      {/* Animated Background Circles */}
      <motion.div
        className="absolute w-96 h-96 bg-purple-300 rounded-full top-[-100px] left-[-100px] opacity-50"
        animate={{ scale: [1, 1.5, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-pink-300 rounded-full bottom-[-100px] right-[-100px] opacity-50"
        animate={{ scale: [1, 1.4, 1], rotate: [360, 180, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
      />

      <h1 className="text-6xl font-extrabold text-white mb-12 z-10 drop-shadow-lg text-center">
        ⚡ EV Charging Hub
      </h1>

      <div className="flex space-x-8 z-10">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/login")}
          className="px-8 py-4 bg-white text-purple-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition"
        >
          Login
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/register")}
          className="px-8 py-4 bg-white text-pink-600 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition"
        >
          Register
        </motion.button>
      </div>
    </div>
  );
}

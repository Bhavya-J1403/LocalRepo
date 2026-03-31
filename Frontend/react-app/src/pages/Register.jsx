// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const register = async () => {
//     try {
//       await api.post("/auth/register", form); // ✅ matches backend fields
//       alert("Registered successfully! Please login.");
//       navigate("/login");
//     } catch (err) {
//       // show backend error (e.g., "User already exists")
//       setError(err.response?.data?.message || "Registration failed");
//     }
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-8 rounded shadow w-96">
//         <h2 className="text-2xl mb-4">Register</h2>

//         {error && <p className="text-red-500 mb-3">{error}</p>}

//         <input
//           name="name"
//           placeholder="Full Name"
//           className="w-full mb-3 p-2 border"
//           onChange={handleChange}
//         />

//         <input
//           name="email"
//           placeholder="Email"
//           className="w-full mb-3 p-2 border"
//           onChange={handleChange}
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="w-full mb-4 p-2 border"
//           onChange={handleChange}
//         />

//         <button
//           onClick={register}
//           className="w-full bg-green-600 text-white py-2 rounded"
//         >
//           Register
//         </button>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";


export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    setError("");
    try {
      await api.post("/auth/register", form);
      alert("Registered successfully! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card glass">
        <h2 className="register-title">Create Account</h2>
        <p className="register-subtitle">
          Join EV Charging Hub and power your journey ⚡
        </p>

        {error && <div className="error-box">{error}</div>}

        <input
          name="name"
          placeholder="Full Name"
          className="input"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email Address"
          className="input"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="input"
          onChange={handleChange}
        />

        <button onClick={register} className="register-btn">
          Register
        </button>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}

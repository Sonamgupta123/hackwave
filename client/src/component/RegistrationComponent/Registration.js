import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa"; // 👈 Icons
import "./Registration.css";

const Registration = () => {
  const [role, setRole] = useState("normal");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("⚠️ Please fill out all fields!");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("📧 Enter a valid email address!");
      return;
    }

    if (password.length < 6) {
      alert("🔑 Password must be at least 6 characters!");
      return;
    }

    setLoading(true);

    try {
      const newUser = { name, email, password, role };

      const response = await axios.post("http://localhost:3001/register", newUser);

      if (response.data.success) {
        alert("✅ Registration Successful!");
        if (role === "normal") { 
          navigate("/login");

         } else { 
          navigate("/voice-assistant"); 

         }
      } else {
        alert(`⚠️ ${response.data.message || "Registration failed!"}`);
      }
    } catch (error) {
      console.error(error);
      alert(`❌ Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register">
      <div className="form-container">
        <div className="user-icon">
          <FaUser size={50} />
        </div>
        <h2>User Registration</h2>

        <form onSubmit={handleRegister} className="form">
          {/* Name */}
          <div className="input-box">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Enter your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="input-box">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="input-box">
            <FaLock className="icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* Role Selection */}
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="normal">👤 Normal User</option>
            <option value="blind">🎙️ Blind User</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
};

export default Registration;

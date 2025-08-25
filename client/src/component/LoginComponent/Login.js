import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUser, FaLock } from "react-icons/fa"; // 👈 Icons import
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3001/register/login", {
        email,
        password,
      });

      if (response.data.success) {
        alert("✅ Login successful!");
        localStorage.setItem("user", JSON.stringify(response.data.user));

        if (response.data.user.role === "normal") {
          navigate("/voice-assistant");
        } else {
          navigate("/normal-user");
        }
      } else {
        alert("❌ Invalid email or password");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("❌ Server error, please try again");
    }
  };

  return (
    <section className="login">
      <div className="form-container">
        {/* 👤 User Logo */}
        <div className="user-icon">
          <FaUser size={60} />
        </div>

        <h2>Sign In</h2>

        <form onSubmit={handleLogin} className="form">
          <div className="input-box">
            <FaUser className="icon" />
            <input
              type="email"
              placeholder="Username or Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">LOGIN</button>
        </form>

        <p className="register-link">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>Register Here</span>
        </p>
      </div>
    </section>
  );
};

export default Login;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/login", {
        email,
        password,
      });

      if (response.data.success) {
  navigate("/dashboard");
}
    } catch (error) {
      alert("Invalid Email or Password");
      console.log(error);
    }
  };

  return (
    <div className="login-page">

      <div className="left-panel">
        <h1>🚀 Placement Portal</h1>

        <h2>Shape Your Career</h2>

        <p>
          Practice Aptitude, Coding, Mock Interviews,
          Resume Building and Track Your Placement Readiness.
        </p>

        <div className="features">
          <div>✅ Aptitude Tests</div>
          <div>💻 Coding Practice</div>
          <div>🎯 Mock Interviews</div>
          <div>📄 Resume Builder</div>
        </div>
      </div>

      <div className="login-card">
        <h2>Welcome Back 👋</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p className="register-text">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>

    </div>
  );
}

export default Login;
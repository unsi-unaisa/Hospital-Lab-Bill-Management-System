import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        username: username,
        password: password,
      });

      console.log("Server Response:", res.data);

      if (res.data.token) {
        // 1. Save the token for future API calls
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("username", username);

       
        console.log("Login Successful, redirecting...");
        
        // 3. Redirect to home
        navigate("/home");
      } else {
        setError("Token not received from server.");
      }
    } catch (err) {
      console.error("Login Error Details:", err.response);
      
      if (err.response) {
        // The request was made and the server responded with a status code
        setError(err.response.data.error || "Invalid username or password");
      } else if (err.request) {
        // The request was made but no response was received
        setError("No response from server. Check CORS settings or if Django is running.");
      } else {
        setError("An error occurred during setup.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Hospital Lab Login</h2>

        {error && <div className="error-message" style={{color: 'red', marginBottom: '10px'}}>{error}</div>}

        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
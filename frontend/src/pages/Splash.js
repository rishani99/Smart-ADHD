import React from "react";
import { useNavigate } from "react-router-dom";

const Splash = () => {
  const navigate = useNavigate();

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(to right, #6a11cb, #2575fc)",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  };

  const cardStyle = {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    maxWidth: "500px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  };

  const titleStyle = { fontSize: "2.5rem", marginBottom: "20px", color: "#333" };
  const descStyle = { fontSize: "1.1rem", marginBottom: "30px", color: "#555" };
  const buttonStyle = {
    padding: "12px 25px",
    fontSize: "1rem",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
    margin: "0 10px",
    transition: "all 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Welcome to Smart ADHD</h1>
        <p style={descStyle}>
          Smart ADHD is a platform designed to help individuals manage ADHD-related
          tasks, schedules, and activities efficiently. Stay focused, organized,
          and productive.
        </p>
        <div>
          <button
            style={{ ...buttonStyle, backgroundColor: "#4caf50", color: "white" }}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
          <button
            style={{ ...buttonStyle, backgroundColor: "#2196f3", color: "white" }}
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>
        </div>
      </div>
    </div>
  );
};

export default Splash;

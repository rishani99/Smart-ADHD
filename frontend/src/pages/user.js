import React, { useState } from "react";

export default function User() {
  // Editable user state
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: "",
  });

  // Dummy activities
  const [activities] = useState([
    { type: "Quiz", title: "ADHD Quiz", marks: 18, date: "2025-12-14" },
    { type: "Game", title: "Puzzle Game", result: "Completed", date: "2025-12-13" },
    { type: "Music", title: "Relaxing Music", duration: "30 min", date: "2025-12-12" },
  ]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // ---------------- Styles ----------------
  const containerStyle = {
    minHeight: "100vh",
    padding: "90px 20px",
    background: "radial-gradient(circle at top right,#4b21c3,#121637)",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
  };

  const boxStyle = {
    background: "rgba(255,255,255,0.06)",
    padding: "30px",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    marginBottom: "30px",
    maxWidth: "600px",
    margin: "auto",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  };

  const activityStyle = {
    background: "rgba(255,255,255,0.1)",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px",
  };

  return (
    <div style={containerStyle}>
      {/* User Details */}
      <div style={boxStyle}>
        <h2>User Profile</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={user.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={user.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="number"
          name="age"
          placeholder="Enter your age"
          value={user.age}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      {/* Activities */}
      <div style={boxStyle}>
        <h2>User Activities</h2>

        {activities.length === 0 ? (
          <p>No activities yet</p>
        ) : (
          activities.map((act, index) => (
            <div key={index} style={activityStyle}>
              <strong>{act.type}</strong> – {act.title} <br />
              {act.marks && <>Marks: {act.marks}<br /></>}
              {act.result && <>Result: {act.result}<br /></>}
              {act.duration && <>Duration: {act.duration}<br /></>}
              <small>{act.date}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

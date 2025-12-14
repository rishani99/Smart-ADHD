import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Religion() {
  const nav = useNavigate();
  const [activeNav, setActiveNav] = useState("religion");

 const headerStyle = {
    background: "rgba(0,0,0,0.45)",
    backdropFilter: "blur(12px)",
    padding: "18px",
    textAlign: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: "1px solid rgba(255,255,255,0.2)",
    color: "#fff",
  };
  const navLinkStyle = {
    color: "#ddd",
    margin: "0 15px",
    fontWeight: 500,
    textDecoration: "none",
    paddingBottom: "5px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const activeNavLinkStyle = {
    color: "#ffd700",
    borderBottom: "2px solid #ffd700",
  };

  const containerStyle = {
    background: "radial-gradient(circle at top right,#4b21c3,#121637)",
    minHeight: "100vh",
    padding: "30px",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
    overflow: "hidden", // 
};


  const headerTitleStyle = {
    fmargin: "0 0 15px 0", 
          fontSize: "2.2rem",
          background: "linear-gradient(45deg, #ffd700, #ffed4e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "700"
  };

  const sectionTitleStyle = {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "15px",
    textAlign: "center",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
    marginTop: "30px",
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.15)",
    transition: "0.3s",
    backdropFilter: "blur(10px)",
  };

  const hoverOn = (e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.background = "rgba(255,255,255,0.18)";
  };

  const hoverOff = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
  };

  const items = [
    { emoji: "🕯️", name: "Buddhist Chanting", url: "https://www.youtube.com/watch?v=BcI7n6HS6q8" },
    { emoji: "📿", name: "Pirith Chanting", url: "https://www.youtube.com/watch?v=QZbuj3RJcjI" },
    { emoji: "🕌", name: "Islamic Healing (Ruqyah)", url: "https://www.youtube.com/watch?v=Kk8NwATIUcY" },
    { emoji: "✝️", name: "Christian Prayer Music", url: "https://www.youtube.com/watch?v=U3YGczmlbV8" },
    { emoji: "🕉️", name: "Hindu Mantra Meditation", url: "https://www.youtube.com/watch?v=7d6muci-8KQ" },
    { emoji: "📘", name: "Mindfulness (Universal)", url: "https://www.youtube.com/watch?v=inpok4MKVLM" },
  ];

  return (
    <div style={containerStyle}>
      {/* Header + Navbar */}
      <header style={headerStyle}>
        <h1 style={headerTitleStyle}>🙏 Religious Healing</h1>
        <nav>
          {["dashboard", "music", "religion", "aibot"].map((item) => (
            <span
              key={item}
              style={{
                ...navLinkStyle,
                ...(activeNav === item ? activeNavLinkStyle : {}),
              }}
              onClick={() => {
                setActiveNav(item);
                if (item !== "religion") nav(`/${item}`);
              }}
              onMouseOver={(e) => {
                if (activeNav !== item) e.target.style.color = "#ffd700";
              }}
              onMouseOut={(e) => {
                if (activeNav !== item) e.target.style.color = "#ddd";
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </span>
          ))}
        </nav>
        
      </header>

      {/* Grid */}
      <h2 style={sectionTitleStyle}>Spiritual Audio</h2>
      <div style={gridStyle}>
        {items.map((item, idx) => (
          <div
            key={idx}
            style={cardStyle}
            onMouseOver={hoverOn}
            onMouseOut={hoverOff}
            onClick={() => window.open(item.url, "_blank")}
          >
            <div style={{ fontSize: "3rem" }}>{item.emoji}</div>
            <h3 style={{ marginTop: "10px" }}>{item.name}</h3>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", marginTop: "40px", opacity: 0.7, fontSize: "0.9rem" }}>
        © 2025 Smart ADHD — Spiritual Healing
      </footer>
    </div>
  );
}

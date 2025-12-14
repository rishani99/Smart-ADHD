import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Music() {
  const nav = useNavigate();
  const [activeNav, setActiveNav] = useState("music");

  /* ---------------- Styles ---------------- */
  const containerStyle = {
    background: "radial-gradient(circle at top right,#4b21c3,#121637)",
    minHeight: "100vh",
    padding: "30px",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
  };

  const headerStyle = {
    background: "rgba(0,0,0,0.45)",
    backdropFilter: "blur(12px)",
    padding: "18px",
    textAlign: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  };

  const navLinkStyle = {
    color: "#ddd",
    margin: "0 15px",
    fontWeight: 500,
    cursor: "pointer",
    paddingBottom: "5px",
    transition: "all 0.3s ease",
  };

  const activeNavStyle = {
    color: "#ffd700",
    borderBottom: "2px solid #ffd700",
  };

  const headerBoxStyle = {
    textAlign: "center",
    padding: "25px",
    margin: "30px auto",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.15)",
    maxWidth: "800px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
    marginTop: "30px",
  };

  const cardStyle = {
    padding: "30px 20px",
    cursor: "pointer",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    textAlign: "center",
    transition: "all 0.3s ease",
  };

  /* ---------------- Hover Fix (IMPORTANT) ---------------- */
  const hoverEffect = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.background = "rgba(255,255,255,0.15)";
  };

  const removeHover = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.1)";
  };

  /* ---------------- Music Data ---------------- */
  const musicList = [
    { emoji: "🎧", name: "Deep Focus Music", url: "https://www.youtube.com/watch?v=WPni755-Krg" },
    { emoji: "🎼", name: "Classical Calm", url: "https://www.youtube.com/watch?v=PskIavG6oKo" },
    { emoji: "☕", name: "Lo-Fi Study Beats", url: "https://www.youtube.com/watch?v=jfKfPfyJRdk" },
    { emoji: "🌧️", name: "Rain Sounds", url: "https://www.youtube.com/watch?v=q76bMs-NwRk" },
    { emoji: "🔥", name: "ADHD Focus Booster", url: "https://www.youtube.com/watch?v=QzQYA9Qjsi0" },
    { emoji: "🌿", name: "Relax & Mindfulness", url: "https://www.youtube.com/watch?v=ZToicYcHIOU" },
  ];

  return (
    <div style={containerStyle}>

      {/* -------- Header -------- */}
      <header style={headerStyle}>
        <h1
          style={{
            fontSize: "2.2rem",
            background: "linear-gradient(45deg,#ffd700,#ffed4e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "15px",
          }}
        >
          🎵 Music Therapy
        </h1>

        <nav>
          {["dashboard", "music", "religion", "aibot"].map((item) => (
            <span
              key={item}
              style={{
                ...navLinkStyle,
                ...(activeNav === item ? activeNavStyle : {}),
              }}
              onClick={() => {
                setActiveNav(item);
                nav(`/${item}`);
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </span>
          ))}
        </nav>
      </header>

      {/* -------- Intro -------- */}
      <div style={headerBoxStyle}>
        <h2
          style={{
            fontSize: "2.3rem",
            background: "linear-gradient(45deg,#ffd700,#ffed4e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🎧 Relax & Improve Focus
        </h2>
        <p style={{ opacity: 0.85 }}>
          Listen to carefully selected music to improve focus and reduce stress.
        </p>
      </div>

      {/* -------- Music Grid -------- */}
      <h2 style={{ textAlign: "center", fontSize: "1.8rem" }}>
        Popular Playlists
      </h2>

      <div style={gridStyle}>
        {musicList.map((music, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseEnter={hoverEffect}
            onMouseLeave={removeHover}
            onClick={() => {
              // eslint-disable-next-line no-undef
              if (typeof window !== "undefined" && window.open) {
                // eslint-disable-next-line no-undef
                window.open(music.url, "_blank");
              }
            }}
          >
            <div style={{ fontSize: "3rem" }}>{music.emoji}</div>
            <h3 style={{ marginTop: "10px" }}>{music.name}</h3>
          </div>
        ))}
      </div>

      {/* -------- Footer -------- */}
      <footer
        style={{
          textAlign: "center",
          marginTop: "50px",
          opacity: 0.7,
          fontSize: "0.9rem",
        }}
      >
        © 2025 Smart ADHD — Music Therapy
      </footer>
    </div>
  );
}

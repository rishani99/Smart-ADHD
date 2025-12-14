import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const nav = useNavigate();
  const [activeNav, setActiveNav] = useState("dashboard");

  const NAV_ITEMS = ["dashboard","game", "music", "religion", "aibot"];

  const categories = [
    { name: "Games", path: "/game", icon: "🎮", description: "Focus-enhancing games", color: "#FF6B6B" },
    { name: "Music", path: "/music", icon: "🎵", description: "Therapeutic sound therapy", color: "#4ECDC4" },
    { name: "Religion", path: "/religion", icon: "🕊️", description: "Spiritual guidance", color: "#45B7D1" },
    { name: "AI Bot", path: "/aibot", icon: "🤖", description: "Personal assistant", color: "#96CEB4" }
  ];

  const features = [
    { icon: "⚡", title: "Focus Training", desc: "Improve concentration" },
    { icon: "😌", title: "Stress Relief", desc: "Reduce anxiety" },
    { icon: "🎯", title: "Goal Setting", desc: "Track progress" },
    { icon: "📊", title: "Analytics", desc: "Monitor performance" }
  ];

  return (
    <div
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: "radial-gradient(circle at top right,#4b21c3,#121637)",
        color: "#fff",
        minHeight: "100vh"
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(12px)",
          padding: "18px",
          textAlign: "center",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          borderBottom: "1px solid rgba(255,255,255,0.2)"
        }}
      >
        <h1
          style={{
            margin: "0 0 15px 0",
            fontSize: "2.2rem",
            background: "linear-gradient(45deg, #ffd700, #ffed4e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "700"
          }}
        >
          🧠 Smart ADHD Dashboard
        </h1>

        {/* Navigation */}
        <nav>
          {NAV_ITEMS.map((item) => (
            <span
              key={item}
              onClick={() => {
                setActiveNav(item);
                if (item !== "dashboard") nav(`/${item}`);
              }}
              style={{
                color: activeNav === item ? "#ffd700" : "#ddd",
                margin: "0 15px",
                fontWeight: 500,
                cursor: "pointer",
                paddingBottom: "5px",
                borderBottom: activeNav === item ? "2px solid #ffd700" : "none",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                if (activeNav !== item) e.target.style.color = "#ffd700";
              }}
              onMouseLeave={(e) => {
                if (activeNav !== item) e.target.style.color = "#ddd";
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </span>
          ))}
        </nav>

        {/* Quiz Button */}
        <button
        onClick={() => nav("/QuizPage")}
        style={{
        background: "#ffd700",
        color: "#000",
        padding: "10px 20px",
        borderRadius: "25px",
        border: "none",
        fontWeight: "600",
        cursor: "pointer",
        position: "absolute",
        right: "20px",
        top: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        transition: "background 0.3s ease"
      }}
  onMouseEnter={(e) => (e.target.style.background = "#ffea4d")}
  onMouseLeave={(e) => (e.target.style.background = "#ffd700")}
>
  Attempt Quiz
</button>


      </header>

      {/* Welcome Section */}
      <section
        style={{
          textAlign: "center",
          padding: "60px 20px 40px",
          background: "rgba(255,255,255,0.05)",
          margin: "20px auto",
          maxWidth: "800px",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.1)"
        }}
      >
        <h2 style={{ fontSize: "2rem", marginBottom: "15px", fontWeight: 600 }}>
          Welcome to Your Focus Hub
        </h2>
        <p
          style={{
            fontSize: "1.1rem",
            opacity: 0.9,
            lineHeight: 1.6,
            maxWidth: "600px",
            margin: "0 auto"
          }}
        >
          Discover tools and techniques designed to help improve focus, reduce
          stress, and enhance productivity.
        </p>
      </section>

      {/* Categories */}
      <div
        style={{
          width: "90%",
          maxWidth: "1180px",
          margin: "auto",
          padding: "50px 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
          textAlign: "center"
        }}
      >
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => nav(cat.path)}
            style={{
              padding: "30px 20px",
              cursor: "pointer",
              borderRadius: "15px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "15px",
              minHeight: "150px",
              justifyContent: "center",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.background = "rgba(255,255,255,0.15)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.2)";
              e.currentTarget.style.border = `2px solid ${cat.color}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "rgba(255,255,255,0.1)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.2)";
            }}
          >
            <span style={{ fontSize: "2.5rem" }}>{cat.icon}</span>
            <h3 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 600 }}>
              {cat.name}
            </h3>
            <p style={{ margin: 0, opacity: 0.8, fontSize: "0.9rem" }}>
              {cat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Features */}
      <section style={{ padding: "40px 20px" }}>
        <h3
          style={{
            textAlign: "center",
            fontSize: "1.8rem",
            marginBottom: "30px",
            fontWeight: 600
          }}
        >
          Key Features
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px"
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.05)",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.1)"
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>
                {f.icon}
              </div>
              <h4 style={{ margin: "10px 0 5px", fontSize: "1.1rem" }}>
                {f.title}
              </h4>
              <p style={{ margin: 0, opacity: 0.8, fontSize: "0.9rem" }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section
        style={{
          background: "rgba(255,255,255,0.05)",
          padding: "30px",
          margin: "40px auto",
          maxWidth: "800px",
          borderRadius: "15px",
          textAlign: "center",
          border: "1px solid rgba(255,255,255,0.1)"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: "20px"
          }}
        >
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "700", color: "#ffd700" }}>
              15+
            </div>
            <div style={{ opacity: 0.8 }}>Focus Tools</div>
          </div>

          <div>
            <div style={{ fontSize: "2rem", fontWeight: "700", color: "#4ECDC4" }}>
              24/7
            </div>
            <div style={{ opacity: 0.8 }}>Available</div>
          </div>

          <div>
            <div style={{ fontSize: "2rem", fontWeight: "700", color: "#FF6B6B" }}>
              100%
            </div>
            <div style={{ opacity: 0.8 }}>Personalized</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "25px",
          marginTop: "50px",
          background: "rgba(0,0,0,0.45)",
          borderTop: "1px solid rgba(255,255,255,0.25)",
          fontSize: "0.9rem",
          opacity: 0.8
        }}
      >
        <div>© 2025 Smart ADHD — All Rights Reserved</div>
        <div style={{ fontSize: "0.8rem", opacity: 0.6 }}>
          Designed for better focus and mental wellness
        </div>
      </footer>

      {/* Media Queries */}
      <style>{`
        @media (max-width: 768px) {
          nav span {
            display: block;
            margin: 10px 0;
          }
          button {
            position: static !important;
            margin-top: 15px;
          }
        }
      `}</style>
    </div>
  );
}

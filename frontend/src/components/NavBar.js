import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // eslint-disable-next-line no-undef
    localStorage.removeItem("token");
    navigate("/"); // navigate to login
  };

  const navStyle = {
    position: "fixed", // always visible
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 25px",
    background: "rgba(0, 0, 0, 0.45)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
  };

  const linkStyle = {
    color: "#ddd",
    textDecoration: "none",
    margin: "0 15px",
    fontWeight: "600",
    transition: "color 0.3s",
  };

  const buttonStyle = {
    background: "#ffd700",
    color: "#000",
    padding: "8px 18px",
    borderRadius: "25px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.3s",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  };

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Game", path: "/game" },
    { name: "Music", path: "/music" },
    { name: "Religion", path: "/religion" },
    { name: "AI Bot", path: "/aibot" },
    { name: "User", path: "/user" },
  ];

  return (
    <div style={navStyle}>
      <div style={{ display: "flex", alignItems: "center" }}>
        {links.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={linkStyle}
            onMouseOver={(e) => (e.target.style.color = "#ffd700")}
            onMouseOut={(e) => (e.target.style.color = "#ddd")}
          >
            {item.name}
          </Link>
        ))}
      </div>
      <button
        onClick={handleLogout}
        style={buttonStyle}
        onMouseOver={(e) => (e.target.style.background = "#ffea4d")}
        onMouseOut={(e) => (e.target.style.background = "#ffd700")}
      >
        Logout
      </button>
    </div>
  );
}

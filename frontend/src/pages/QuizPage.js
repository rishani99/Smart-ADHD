import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function QuizPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalMarks, setTotalMarks] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "How often do you have trouble focusing on tasks?",
      options: [
        { text: "Always", marks: 4 },
        { text: "Often", marks: 3 },
        { text: "Sometimes", marks: 2 },
        { text: "Rarely", marks: 1 },
        { text: "Never", marks: 0 },
      ],
    },
    {
      question: "Do you struggle with organization?",
      options: [
        { text: "Constantly", marks: 4 },
        { text: "Frequently", marks: 3 },
        { text: "Occasionally", marks: 2 },
        { text: "Never", marks: 0 },
      ],
    },
    {
      question: "Do you find it difficult to complete tasks on time?",
      options: [
        { text: "Always", marks: 4 },
        { text: "Often", marks: 3 },
        { text: "Sometimes", marks: 2 },
        { text: "Rarely", marks: 1 },
        { text: "Never", marks: 0 },
      ],
    },
  ];

  const handleAnswer = (marks) => {
    setTotalMarks((prev) => prev + marks);
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  useEffect(() => {
    let timer;
    if (showResult && totalMarks < 50) {
      // eslint-disable-next-line no-undef
      timer = setTimeout(() => navigate("/game"), 3000);
    }
    // eslint-disable-next-line no-undef
    return () => clearTimeout(timer);
  }, [showResult, totalMarks, navigate]);

  const containerStyle = {
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Poppins', sans-serif",
    background: "radial-gradient(circle at top right,#4b21c3,#121637)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const questionBoxStyle = {
    background: "rgba(255,255,255,0.05)",
    padding: "30px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.2)",
    maxWidth: "600px",
    width: "100%",
    textAlign: "center",
    marginBottom: "30px",
    backdropFilter: "blur(10px)",
  };

  const buttonStyle = {
    padding: "12px 25px",
    margin: "10px",
    borderRadius: "25px",
    border: "none",
    background: "#ffd700",
    color: "#000",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const hoverButtonStyle = { background: "#ffea4d" };

  // ---------------- Render Result ----------------
  if (showResult) {
    return (
      <div style={containerStyle}>
        <div style={questionBoxStyle}>
          <h2>Your Quiz Result</h2>
          <p>Total Marks: {totalMarks}</p>
          {totalMarks >= 50 ? (
            <p style={{ color: "#ff6b6b", fontWeight: "600" }}>
              You may have ADHD traits. Please consult a specialist.
            </p>
          ) : (
            <p>Redirecting to Games in 3 seconds...</p>
          )}
          <button
            style={buttonStyle}
            onClick={() => navigate("/dashboard")}
            onMouseEnter={(e) => (e.target.style.background = hoverButtonStyle.background)}
            onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
          >
            Back to Dashboard
          </button>
          <button
            style={buttonStyle}
            onClick={() => navigate("/user")}
            onMouseEnter={(e) => (e.target.style.background = hoverButtonStyle.background)}
            onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
          >
            Go to User Profile
          </button>
        </div>
      </div>
    );
  }

  // ---------------- Render Quiz ----------------
  return (
    <div style={containerStyle}>
      <div style={questionBoxStyle}>
        <h2>{questions[currentQuestion].question}</h2>
        <div>
          {questions[currentQuestion].options.map((opt, i) => (
            <button
              key={i}
              style={buttonStyle}
              onClick={() => handleAnswer(opt.marks)}
              onMouseEnter={(e) => (e.target.style.background = hoverButtonStyle.background)}
              onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
            >
              {opt.text}
            </button>
          ))}
        </div>
        <p style={{ marginTop: "20px", opacity: 0.7 }}>
          Question {currentQuestion + 1} of {questions.length}
        </p>
        <button
          style={buttonStyle}
          onClick={() => navigate("/user")}
          onMouseEnter={(e) => (e.target.style.background = hoverButtonStyle.background)}
          onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
        >
          Go to User Profile
        </button>
      </div>
    </div>
  );
}

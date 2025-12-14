import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Game() {
  const navigate = useNavigate();
  const [marks, setMarks] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [grade, setGrade] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const marksValue = parseFloat(marks);

    if (marksValue >= 50) {
      setGrade('AD');
    } else {
      setGrade('HD');
    }

    setSubmitted(true);
  };

  // ---------------- Redirect based on Grade ----------------
  useEffect(() => {
    let timer;
    if (submitted) {
      // eslint-disable-next-line no-undef
      timer = setTimeout(() => {
        if (grade === 'AD') {
          navigate('/games');  // AD => redirect to /games
        } else if (grade === 'HD') {
          navigate('/dashboard');  // HD => redirect to /dashboard
        }
      }, 2000); // 2 seconds delay
    }
    return () => {
      // eslint-disable-next-line no-undef
      if (timer) clearTimeout(timer);
    };
  }, [submitted, grade, navigate]);

  // ---------------- Styles ----------------
  const containerStyle = {
    minHeight: '100vh',
    background: 'radial-gradient(circle at top right,#4b21c3,#121637)',
    color: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Poppins', sans-serif",
    padding: '20px',
  };

  const boxStyle = {
    background: 'rgba(255,255,255,0.05)',
    padding: '40px 30px',
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.2)',
    backdropFilter: 'blur(10px)',
    textAlign: 'center',
    minWidth: '320px',
    maxWidth: '400px',
    width: '100%',
  };

  const inputStyle = {
    padding: '12px 15px',
    width: '100%',
    margin: '15px 0',
    borderRadius: '25px',
    border: '1px solid rgba(255,255,255,0.3)',
    outline: 'none',
    fontSize: '1rem',
    textAlign: 'center',
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
  };

  const buttonStyle = {
    padding: '12px 25px',
    borderRadius: '25px',
    border: 'none',
    background: '#ffd700',
    color: '#000',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '10px',
  };

  const hoverButtonStyle = {
    background: '#ffea4d',
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <h2>Enter Your Marks</h2>
            <input
              type="number"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              placeholder="Enter marks (out of 50)"
              min="0"
              max="50"
              required
              style={inputStyle}
            />
            <button
              type="submit"
              style={buttonStyle}
              onMouseEnter={(e) => (e.target.style.background = hoverButtonStyle.background)}
              onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
            >
              Submit
            </button>
          </form>
        ) : (
          <div>
            <h2>Your Grade: {grade}</h2>
            <p>Marks: {marks}/50</p>
            <p style={{ opacity: 0.7 }}>
              {grade === 'AD' ? 'Redirecting to Games...' : 'Redirecting to Dashboard...'}
            </p>
            <button
              onClick={() => {
                if (grade === 'AD') navigate('/games');
                else navigate('/dashboard');
              }}
              style={buttonStyle}
              onMouseEnter={(e) => (e.target.style.background = hoverButtonStyle.background)}
              onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
            >
              Go Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

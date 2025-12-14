import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from "./components/NavBar";
import Login from './pages/login';
import Signup from './pages/signup';
import Dashboard from './pages/dashboard';
import Music from './pages/music';
import Religion from './pages/religion';
import AIbot from './pages/aibot';
import Game from './pages/game';
import QuizPage from './pages/QuizPage';
import User from './pages/user';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Login />} /> 
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/music" element={<Music />} />
        <Route path="/religion" element={<Religion />} />
        <Route path="/aibot" element={<AIbot />} />
        <Route path="/games" element={<Game />} />
        <Route path="/QuizPage" element={<QuizPage />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </Router>
  );
}

export default App;

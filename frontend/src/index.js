/* global document */
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Splash from "./pages/Splash";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";
import Music from "./pages/music";
import Religion from "./pages/religion";
import AIBot from "./pages/aibot";
import QuizPage from "./pages/QuizPage";
import Game from "./pages/game";
import User from "./pages/user";
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/nav" element={<NavBar />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/music" element={<Music />} />
        <Route path="/religion" element={<Religion />} />
        <Route path="/aibot" element={<AIBot />} />
        <Route path="/QuizPage" element={<QuizPage />} />
        <Route path="/game" element={<Game />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

# 🧠 SmartADHD System

SmartADHD is an AI-powered web and mobile-supported system designed to assist individuals with ADHD by providing personalized quizzes, games, music, and intelligent guidance. The system analyzes user behavior and quiz results to recommend suitable activities that improve focus, engagement, and cognitive skills.

---

## 🚀 Features

- 🔐 User Authentication (Register & Login with JWT)
- 📊 Interactive Dashboard
- 📝 ADHD Assessment Quiz
- 🎮 ADHD-focused Games
- 🎵 Music for Focus and Relaxation
- 🤖 AI Bot for Personalized Guidance
- 👤 User Profile with Activity Tracking
- 📱 Mobile App Proof-of-Concept (Flutter)
- ☁️ Secure Backend with Database Integration

---

## 🏗️ System Architecture

The system follows a client–server architecture:

- **Frontend:** React.js  
- **Backend:** Node.js + Express  
- **Database:** MongoDB  
- **Authentication:** JWT  
- **AI Integration:** AI API for intelligent responses  
- **Mobile POC:** Flutter  

---

## 🔄 Data Flow Overview

1. Users interact with the frontend (login, quiz, games, AI bot).
2. Frontend sends HTTP requests to backend APIs.
3. JWT authentication secures protected routes.
4. Backend processes requests and business logic.
5. Data is stored and retrieved from the database.
6. JSON responses are sent back to the frontend.
7. UI updates dynamically based on responses.

---

## 📁 Project Structure


// AIBotWithSofia.jsx
import React, { useEffect, useRef, useState } from "react";
import API from "../api"; // your axios instance
import { useNavigate } from "react-router-dom";

/**
 * AIBotWithSofia
 * - Chat UI with messages
 * - "Sofia" visual panel (image) produced by /ai/visual
 * - Speech synthesis (Sofia speaks replies)
 * - Optional speech recognition (user can press mic to talk)
 *
 * Backend endpoints expected:
 * POST /ai/chat   -> { reply: string }
 * POST /ai/visual -> { imageUrl: string } (optional)
 */

export default function AIBotWithSofia() {
  const nav = useNavigate();
  const [activeNav, setActiveNav] = useState("aibot");

  // Chat state
  const [messages, setMessages] = useState([
    { id: 1, from: "sofia", text: "Hi — I'm Sofia. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Visual Sofia state (image or animation URL)
  const [sofiaImage, setSofiaImage] = useState(null);
  const [generatingVisual, setGeneratingVisual] = useState(false);

  // Speech recognition state
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  // Scroll to bottom
  const chatEndRef = useRef(null);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Simple header / UI styles
  const headerStyle = {
    background: "rgba(0,0,0,0.45)",
    backdropFilter: "blur(12px)",
    padding: "18px",
    textAlign: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: "1px solid rgba(255,255,255,0.12)",
    color: "#fff",
  };

  const containerStyle = {
    background: "radial-gradient(circle at top right,#4b21c3,#121637)",
    minHeight: "100vh",
    padding: "20px",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
    display: "flex",
    flexDirection: "column",
    gap: 20,
  };

  const panelStyle = {
    maxWidth: 1100,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "360px 1fr",
    gap: 20,
  };

  const cardStyle = {
    background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 6px 30px rgba(2,6,23,0.6)",
    border: "1px solid rgba(255,255,255,0.04)",
  };

  const sofiaPortraitStyle = {
    width: "100%",
    borderRadius: 10,
    height: 320,
    objectFit: "cover",
    background: "linear-gradient(90deg,#2b0a7b,#0f1b3c)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: 18,
    flexDirection: "column",
  };

  // sendTextMessage: sends message to backend and appends reply
  const sendTextMessage = async (messageText) => {
    if (!messageText?.trim()) return;
    const userMsg = { id: Date.now(), from: "user", text: messageText };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await API.post("/ai/chat", { role: "user", message: messageText });
      const reply = res.data?.reply || "Sorry, I couldn't process that right now.";
      const sofiaMsg = { id: Date.now() + 1, from: "sofia", text: reply };
      setMessages((m) => [...m, sofiaMsg]);

      // Sofia speaks the reply
      speakText(reply);
    } catch (err) {
      const errMsg = { id: Date.now() + 2, from: "sofia", text: "There was an error connecting to the assistant." };
      setMessages((m) => [...m, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Generate or refresh visual Sofia (calls backend)
  const generateVisual = async (promptText) => {
    setGeneratingVisual(true);
    try {
      const res = await API.post("/ai/visual", { prompt: promptText || "Sofia assistant portrait, friendly, warm, subtle glow" });
      const imageUrl = res.data?.imageUrl;
      if (imageUrl) setSofiaImage(imageUrl);
    } catch (err) {
      // fallback: clear or keep old
      console.error("visual error", err);
    } finally {
      setGeneratingVisual(false);
    }
  };

  // Speech synthesis: Sofia speaks
  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(text);
    // small voice selection heuristics
    const voices = speechSynthesis.getVoices();
    // pick a female/soft voice if possible
    const sofiaVoice = voices.find((v) => /female|zira|susan|amy|iverley|sophia/i.test(v.name)) || voices[0];
    if (sofiaVoice) utter.voice = sofiaVoice;
    utter.rate = 0.95;
    utter.pitch = 1.0;
    speechSynthesis.cancel(); // stop previous
    speechSynthesis.speak(utter);
  };

  // Speech recognition: start/stop using Web Speech API
  useEffect(() => {
    // Create recognition object if available
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      recognitionRef.current = null;
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      // append text to input and auto-send
      setInput(text);
      // send after small delay so user sees it
      setTimeout(() => sendTextMessage(text), 300);
    };

    rec.onend = () => {
      setListening(false);
    };

    rec.onerror = (ev) => {
      console.error("Speech recognition error", ev);
      setListening(false);
    };

    recognitionRef.current = rec;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setListening(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  // handle form submit
  const onSubmit = (e) => {
    e.preventDefault();
    sendTextMessage(input);
  };

  // quick presets for patients (calming prompts)
  const presetPrompts = [
    "I feel anxious and can't focus. Can you guide me?",
    "Give me a short breathing exercise for relaxation.",
    "I had trouble sleeping last night — any tips?",
  ];

  // initial visual generation on mount
  useEffect(() => {
    generateVisual();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>🤖 AI Bot — Sofia</h1>
        <nav style={{ marginTop: 8 }}>
          {["dashboard", "music", "religion", "aibot"].map((item) => (
            <span
              key={item}
              style={{
                color: activeNav === item ? "#ffd700" : "#ddd",
                margin: "0 12px",
                cursor: "pointer",
                paddingBottom: 4,
                borderBottom: activeNav === item ? "2px solid #ffd700" : "2px solid transparent",
                transition: "all 0.2s",
                fontWeight: 500,
                textTransform: "capitalize",
              }}
              onClick={() => {
                setActiveNav(item);
                if (item !== "aibot") nav(`/${item}`);
              }}
            >
              {item}
            </span>
          ))}
        </nav>
      </header>

      <main style={panelStyle}>
        {/* LEFT: Sofia visual + controls */}
        <div style={cardStyle}>
          <div style={sofiaPortraitStyle}>
            {sofiaImage ? (
              // visual from backend
              <img
                src={sofiaImage}
                alt="Sofia portrait"
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 10 }}
              />
            ) : (
              <div style={{ padding: 16 }}>
                <div style={{ fontSize: 22, fontWeight: 600 }}>Sofia</div>
                <div style={{ marginTop: 10, opacity: 0.9, maxWidth: 260 }}>
                  A friendly visual assistant here to talk with patients.
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
            <button
              onClick={() => generateVisual()}
              disabled={generatingVisual}
              style={{
                flex: 1,
                padding: "10px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: generatingVisual ? "#666" : "#6c5ce7",
                color: "#fff",
                fontWeight: 600,
              }}
            >
              {generatingVisual ? "Generating..." : "Refresh Sofia Visual"}
            </button>

            <button
              onClick={() => {
                // download current image
                if (!sofiaImage) return alert("No image available yet.");
                const a = document.createElement("a");
                a.href = sofiaImage;
                a.download = "sofia.png";
                document.body.appendChild(a);
                a.click();
                a.remove();
              }}
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "transparent",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Save
            </button>
          </div>

          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 13, opacity: 0.9, marginBottom: 8 }}>Presets</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {presetPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => sendTextMessage(p)}
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: 8,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.02)",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Chat area */}
        <div style={{ ...cardStyle, display: "flex", flexDirection: "column", height: 640 }}>
          <div style={{ flex: 1, overflowY: "auto", paddingRight: 8 }}>
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  display: "flex",
                  gap: 10,
                  marginBottom: 12,
                  alignItems: "flex-start",
                  justifyContent: m.from === "user" ? "flex-end" : "flex-start",
                }}
              >
                {m.from === "sofia" && (
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "#6c5ce7",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    S
                  </div>
                )}

                <div
                  style={{
                    maxWidth: "78%",
                    padding: "12px 14px",
                    borderRadius: 12,
                    background: m.from === "user" ? "linear-gradient(90deg,#0f9d58,#14b56a)" : "rgba(255,255,255,0.04)",
                    color: m.from === "user" ? "#fff" : "#e6e6e6",
                    textAlign: "left",
                    boxShadow: m.from === "user" ? "0 6px 20px rgba(15,157,88,0.15)" : "none",
                  }}
                >
                  <div style={{ fontSize: 14, lineHeight: 1.5 }}>{m.text}</div>
                </div>

                {m.from === "user" && (
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "#111827",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    U
                  </div>
                )}
              </div>
            ))}

            <div ref={chatEndRef} />
          </div>

          {/* Input area */}
          <form onSubmit={onSubmit} style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <button
              type="button"
              onClick={toggleListening}
              title="Tap to speak (speech-to-text)"
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                border: "none",
                background: listening ? "#ff7675" : "rgba(255,255,255,0.03)",
                color: "#fff",
                cursor: "pointer",
                fontSize: 18,
              }}
            >
              🎤
            </button>

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message for Sofia..."
              style={{
                flex: 1,
                padding: "12px 14px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.04)",
                background: "transparent",
                color: "#fff",
                outline: "none",
                fontSize: 15,
              }}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "12px 16px",
                borderRadius: 10,
                border: "none",
                background: "#00b894",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              {loading ? "..." : "Send"}
            </button>

            <button
              type="button"
              onClick={() => {
                // request a visual based on last user message or input
                const lastUser = [...messages].reverse().find((m) => m.from === "user");
                const prompt = lastUser?.text || input || "Sofia smiling, friendly portrait";
                generateVisual(prompt);
              }}
              title="Generate visual from latest prompt"
              style={{
                padding: "12px 12px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.06)",
                background: "transparent",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              🎨
            </button>
          </form>

          <div style={{ marginTop: 10, opacity: 0.8, fontSize: 13 }}>
            Tip: Press the mic to talk, or click a preset. Sofia will speak replies aloud.
          </div>
        </div>
      </main>

      <footer style={{ textAlign: "center", marginTop: 14, opacity: 0.75, fontSize: 13 }}>
        © 2025 Smart ADHD — AI Assistant (Sofia)
      </footer>
    </div>
  );
}

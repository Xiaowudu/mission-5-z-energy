import { useState } from "react";
import zinaCharacter from "../../assets/zina-character.png";
import { useVoice } from "../../hooks/useVoice";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm Zina, your AI road trip assistant! I'm here to help you PLAN your journey and guide you through Z Energy services. You can ask me ANY fuel-related questions along the way, or if you'd like, I can create a personalized journey plan for you! Just guide me through a few quick questions to get started.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  // ✅ FIXED: Correct destructuring from useVoice
  const {
    speak,
    stopSpeaking,
    speaking,
    startListening,
    stopListening,
    listening,
    isSupported,
  } = useVoice();

  const filters = [
    "Find a Z station",
    "Locations",
    "Rewards & Promotions",
    "For Business",
    "About Z",
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5010/api";
      const response = await fetch(`${API_URL}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      const botMessage = { sender: "bot", text: data.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error: Could not reach AI service." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ NEW: Handle voice input
  const handleVoiceInput = () => {
    if (listening) {
      stopListening();
    } else {
      startListening((transcript) => {
        setInput(transcript);
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 200px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Main Content */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          padding: "20px",
          flex: 1,
        }}
      >
        {/* Chat Container */}
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            overflow: "hidden",
            marginBottom: "20px",
          }}
        >
          {/* Chat Messages */}
          <div
            style={{
              height: "400px",
              overflowY: "auto",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  flexDirection: msg.sender === "user" ? "row-reverse" : "row",
                }}
              >
                {/* Avatar */}
                {msg.sender === "bot" && (
                  <img
                    src={zinaCharacter}
                    alt="Zina"
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />
                )}

                {/* Message Bubble with Voice Button */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    maxWidth: "70%",
                  }}
                >
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: "12px",
                      background: msg.sender === "user" ? "#4B0082" : "#F5F5F5",
                      color: msg.sender === "user" ? "#fff" : "#333",
                      lineHeight: 1.5,
                    }}
                  >
                    <strong>{msg.sender === "user" ? "You" : "Zina"}:</strong>{" "}
                    {msg.text}
                  </div>

                  {/* Voice Button - Only for Zina's messages */}
                  {msg.sender === "bot" && (
                    <button
                      onClick={() =>
                        speaking ? stopSpeaking() : speak(msg.text)
                      }
                      style={{
                        alignSelf: "flex-start",
                        background: speaking ? "#FF6600" : "#F5F5F5",
                        border: "1px solid #ddd",
                        borderRadius: "20px",
                        padding: "6px 12px",
                        cursor: "pointer",
                        fontSize: "12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        color: speaking ? "white" : "#333",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        if (!speaking)
                          e.currentTarget.style.background = "#e0e0e0";
                      }}
                      onMouseLeave={(e) => {
                        if (!speaking)
                          e.currentTarget.style.background = "#F5F5F5";
                      }}
                    >
                      {speaking ? "⏹️ Stop" : "🔊 Listen"}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                }}
              >
                <img
                  src={zinaCharacter}
                  alt="Zina"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: "12px",
                    background: "#F5F5F5",
                    color: "#666",
                  }}
                >
                  Zina is typing...
                </div>
              </div>
            )}
          </div>

          {/* ✅ FIXED: Input Bar with Microphone Button */}
          <div
            style={{
              background: "#FF6600",
              padding: "16px 20px",
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            {/* Microphone Button */}
            {isSupported && (
              <button
                onClick={handleVoiceInput}
                disabled={loading}
                style={{
                  background: listening ? "#4B0082" : "white",
                  color: listening ? "white" : "#FF6600",
                  border: listening ? "2px solid white" : "none",
                  borderRadius: "50%",
                  width: "44px",
                  height: "44px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  animation: listening ? "pulse 1.5s infinite" : "none",
                }}
                title="Click to speak"
              >
                🎤
              </button>
            )}

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder={
                listening ? "Listening..." : "Ask anything or use microphone..."
              }
              disabled={loading || listening}
              style={{
                flex: 1,
                padding: "12px 16px",
                border: "none",
                borderRadius: "25px",
                fontSize: "14px",
                outline: "none",
                background: listening ? "#f0f0f0" : "white",
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              style={{
                background: "#4B0082",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "44px",
                height: "44px",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              📤
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: "10px 20px",
                border: `2px solid ${activeFilter === filter ? "#FF6600" : "#ddd"}`,
                background: activeFilter === filter ? "#FFF5F0" : "white",
                color: activeFilter === filter ? "#FF6600" : "#333",
                borderRadius: "20px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: activeFilter === filter ? "bold" : "normal",
                whiteSpace: "nowrap",
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Pulse animation for listening state */}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}

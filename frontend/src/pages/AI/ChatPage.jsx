import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import zinaCharacter from "../../assets/zina-character.png";
import micIcon from "../../assets/Mic icon.png";
import sendIcon from "../../assets/Sent.png";
import { useVoice } from "../../hooks/useVoice";
import goBackIcon from "../../assets/Go back.png";
export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: `Hi, I'm Zina, your AI road trip assistant. I'm here to help you plan your journey and make it easy, smooth, and fun. You can ask me any road trip-related questions along the way, or if you'd like, I can create a personalised journey plan for you. Just send me a message saying "Create plan", and I'll guide you through a few quick questions to get started.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  const stripMarkdown = (text) =>
    text
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/#{1,6} /g, "")
      .replace(/^[*-] /gm, "")
      .replace(/^\d+\. /gm, "")
      .trim();
  const navigate = useNavigate();

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null); 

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    if (input.toLowerCase().includes("create plan")) {
      navigate("/ai/brief");
      return;
    }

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
      const botMessage = { sender: "bot", text: stripMarkdown(data.response) };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error: Could not reach AI service." },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus(); // ← ADD THIS
    }
  };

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
        minHeight: "unset",
        display: "flex",
        flexDirection: "column",
        background: "#FFFFFF",
      }}
    >
      {/* Main Content */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          padding: "20px 0",
          flex: 1,
        }}
      >
        {/* Chat Container */}
        <div
          style={{
            background: "#fff",
            overflow: "hidden",
            marginBottom: "20px",
          }}
        >
          {/* Chat Messages */}
          <div
            style={{
              flex: 1,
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
                {msg.sender === "bot" && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    {i === 0 && (
                      <button
                        onClick={() => navigate(-1)}
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                        }}
                      >
                        <img
                          src={goBackIcon}
                          alt="Go Back"
                          style={{ width: "60px", height: "45px" }}
                        />
                      </button>
                    )}
                    <img
                      src={zinaCharacter}
                      alt="Zina"
                      style={{
                        width: "140px",
                        height: "140px",
                        borderRadius: "0",
                        objectFit: "contain",
                        flexShrink: 0,
                      }}
                    />
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    maxWidth: "70%",
                  }}
                >
                  <div
                    className={msg.sender === "bot" ? "bot-bubble" : ""}
                    style={{
                      padding: "12px 16px",
                      borderRadius: "7px",
                      position: "relative",
                      background: msg.sender === "user" ? "#4B0082" : "#E4E3ED",
                      border:
                        msg.sender === "bot" ? "3px solid #1E196A" : "none",
                      color: msg.sender === "user" ? "#fff" : "#333",
                      lineHeight: 1.5,
                      whiteSpace: "pre-line",
                    }}
                  >
                    <strong>{msg.sender === "user" ? "You" : "Zina"}:</strong>{" "}
                    {msg.text}
                  </div>

                  {msg.sender === "bot" && (
                    <button
                      onClick={() =>
                        speaking ? stopSpeaking() : speak(msg.text)
                      }
                      style={{
                        alignSelf: "flex-start",
                        background: speaking ? "#FF6600" : "#E4E3ED",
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
                          e.currentTarget.style.background = "#E4E3ED";
                      }}
                    >
                      {speaking ? "Stop" : "Listen"}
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
                    width: "140px",
                    height: "140px",
                    borderRadius: "0",
                    objectFit: "contain",
                  }}
                />
                <div
                  className="bot-bubble"
                  style={{
                    padding: "12px 16px",
                    borderRadius: "7px",
                    position: "relative",
                    background: "#E4E3ED",
                    border: "1px solid #1E196A",
                    color: "#666",
                  }}
                >
                  Zina is typing...
                </div>
              </div>
            )}

            {/* Auto-scroll anchor */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div
            style={{
              background:
                "linear-gradient(to right, #F26522, #F68C1E, #FFD503)",
              padding: "16px 20px",
              margin: "0 -20px",
              width: "calc(100% + 40px)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "100%",
              }}
            >
              <div style={{
                flex: 1,
                width: "100%",
                display: "flex",
                alignItems: "center",
                border: "2px solid #1E196A",
                borderRadius: "25px",
                background: listening ? "#f0f0f0" : "white",
                padding: "4px 12px",
              }}>
                <input
                  type="text"
                  className="chat-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder={listening ? "Listening..." : "Ask anything"}
                  disabled={loading || listening}
                  style={{
                    flex: 1,
                    width: "100%",
                    minWidth: 0,
                    padding: "8px 8px",
                    border: "none",
                    outline: "none",
                    fontSize: "14px",
                    color: "#333",
                    background: "transparent",
                  }}
                />
                {isSupported && (
                  <button
                    onClick={handleVoiceInput}
                    disabled={loading}
                    style={{
                      background: listening ? "#4B0082" : "transparent",
                      border: "none",
                      cursor: loading ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      animation: listening ? "pulse 1.5s infinite" : "none",
                    }}
                    title="Click to speak"
                  >
                    <img src={micIcon} alt="microphone" width="28" height="28" />
                  </button>
                )}
                <div style={{
                  width: "1px",
                  height: "24px",
                  backgroundColor: "#1E196A",
                  margin: "0 6px",
                  opacity: 0.4,
                }} />
                <button
                  onClick={handleSend}
                  disabled={loading}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <img src={sendIcon} alt="send" width="28" height="28" />
                </button>
              </div>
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
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .chat-input::placeholder {
          color: #A29C9C;
        }
        .bot-bubble::before {
          content: "";
          position: absolute;
          left: -10px;
          top: 12px;
          border-width: 8px 10px 8px 0;
          border-style: solid;
          border-color: transparent #1E196A transparent transparent;
        }
        .bot-bubble::after {
          content: "";
          position: absolute;
          left: -8px;
          top: 13px;
          border-width: 7px 9px 7px 0;
          border-style: solid;
          border-color: transparent #E4E3ED transparent transparent;
        }
      `}</style>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import zinaCharacter from "../../assets/zina-character.png";
import CustomCalendar from "../../components/ui/CustomCalendar";
import { FaSpinner } from "react-icons/fa";


export default function BriefFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    startLocation: "",
    destination: "",
    date: "",
    routePreference: "",
    includes: [],
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleInclude = (item) => {
    setFormData((prev) => ({
      ...prev,
      includes: prev.includes.includes(item)
        ? prev.includes.filter((i) => i !== item)
        : [...prev.includes, item],
    }));
  };

const handleSubmit = async () => {
  if (!formData.startLocation || !formData.destination) {
    alert("Please enter starting location and destination");
    return;
  }

  setLoading(true);
  try {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5010/api";
    const response = await fetch(`${API_URL}/ai/brief`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        destination: formData.destination,
        dates: formData.date,
        preferences: `Starting from ${formData.startLocation}, route preference: ${formData.routePreference}, includes: ${formData.includes.join(", ")}, notes: ${formData.notes}`,
      }),
    });

    await response.json();
    navigate("/map", {
  state: {
    startLocation: formData.startLocation,
    destination: formData.destination,
  },
});
  } catch (error) {
    console.error("Error:", error);
    alert("Failed to create road plan");
  } finally {
    setLoading(false);
  }
};

  // Results view
  if (plan) {
    return (
      <div style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
        <div
          style={{
            background: "#fff",
            padding: 30,
            borderRadius: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "#4B0082", marginBottom: 20 }}>
            🗺️ Your Road Trip Plan
          </h2>
          <div
            style={{
              whiteSpace: "pre-wrap",
              lineHeight: 1.8,
              marginBottom: 30,
              fontSize: 15,
            }}
          >
            {plan}
          </div>
          <button
            onClick={() => setPlan(null)}
            style={{
              padding: "12px 30px",
              background: "#FF6600",
              color: "white",
              border: "none",
              borderRadius: 25,
              cursor: "pointer",
              fontSize: 16,
              fontWeight: "bold",
            }}
          >
            Create Another Plan
          </button>
        </div>
      </div>
    );
  }

  // Form view
  return (
    <>
    <div
      style={{
        maxWidth: 1000,
        margin: "40px auto",
        padding: "40px 80px",
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        textAlign: "left",
      }}
    >
      {/* Zina Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #F0E6FF 0%, #E6D9FF 100%)",
          padding: 20,
          borderRadius: 12,
          marginBottom: 30,
          display: "flex",
          gap: 20,
          alignItems: "center",
        }}
      >
        {/* Zina Character Image */}
        <img
          src={zinaCharacter}
          alt="Zina"
          style={{
            width: "120px",
            height: "120px",
            objectFit: "contain",
            flexShrink: 0,
          }}
        />

        {/* Message Bubble */}
        <div
          style={{
            background: "white",
            padding: "16px 20px",
            borderRadius: 12,
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            position: "relative",
            flex: 1,
          }}
        >
          {/* Speech bubble arrow */}
          <div
            style={{
              position: "absolute",
              left: "-10px",
              top: "20px",
              width: 0,
              height: 0,
              borderTop: "10px solid transparent",
              borderBottom: "10px solid transparent",
              borderRight: "10px solid white",
            }}
          />

          <p
            style={{
              margin: 0,
              color: "#4B0082",
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong>I CAN RECOMMEND GREAT PLACES FOR YOU TO EXPLORE...</strong>
            <br />
            Fill out this brief and I'll create a personalized road trip plan
            for you!
          </p>
        </div>
      </div>

      {/* Question 1: Starting Location */}
      <div style={{ marginBottom: 25 }}>
        <label
          style={{
            display: "block",
            marginBottom: 12,
            fontWeight: "bold",
            color: "#333",
            textAlign: "left",
          }}
        >
          1. What's your starting location?
        </label>
        <input
          type="text"
          placeholder="e.g. Auckland Airport"
          value={formData.startLocation}
          onChange={(e) => handleInputChange("startLocation", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
            fontSize: 14,
            boxSizing: "border-box",
          }}
        />
      </div>

      {/* Question 2: Destination */}
      <div style={{ marginBottom: 25 }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: "bold",
            color: "#333",
          }}
        >
          2. What's your destination?
        </label>
        <input
          type="text"
          placeholder="e.g. Sky Tower, Auckland"
          value={formData.destination}
          onChange={(e) => handleInputChange("destination", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
            fontSize: 14,
            boxSizing: "border-box",
          }}
        />
      </div>

      {/* Question 3: Date */}
      <div style={{ marginBottom: 25 }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: "bold",
            color: "#333",
          }}
        >
          3. Select your trip dates:
        </label>
        <CustomCalendar
          selectedDate={formData.date}
          onDateChange={(date) => handleInputChange("date", date)}
        />
      </div>

      {/* Question 4: Route Preference */}
      <div style={{ marginBottom: 25 }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: "bold",
            color: "#333",
          }}
        >
          4. What's your Route preference?
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {["Fastest", "Balanced", "Scenic"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleInputChange("routePreference", option)}
              style={{
                padding: 12,
                border: `2px solid ${formData.routePreference === option ? "#FF6600" : "#ddd"}`,
                background:
                  formData.routePreference === option ? "#FFF5F0" : "white",
                borderRadius: 25,
                cursor: "pointer",
                fontWeight:
                  formData.routePreference === option ? "bold" : "normal",
                color: formData.routePreference === option ? "#FF6600" : "#333",
                fontSize: 14,
                transition: "all 0.2s",
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Question 5: Includes */}
      <div style={{ marginBottom: 25 }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: "bold",
            color: "#333",
          }}
        >
          5. What would you like to include?
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {["Fuel", "Food", "Electric time"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => toggleInclude(option)}
              style={{
                padding: 12,
                border: `2px solid ${formData.includes.includes(option) ? "#FF6600" : "#ddd"}`,
                background: formData.includes.includes(option)
                  ? "#FFF5F0"
                  : "white",
                borderRadius: 25,
                cursor: "pointer",
                fontWeight: formData.includes.includes(option)
                  ? "bold"
                  : "normal",
                color: formData.includes.includes(option) ? "#FF6600" : "#333",
                fontSize: 14,
                transition: "all 0.2s",
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Question 6: Additional Notes */}
      <div style={{ marginBottom: 30 }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: "bold",
            color: "#333",
          }}
        >
          6. Anything else you wish to add?
        </label>
        <textarea
          placeholder="Add notes..."
          value={formData.notes}
          onChange={(e) => handleInputChange("notes", e.target.value)}
          rows={4}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
            fontSize: 14,
            resize: "vertical",
            boxSizing: "border-box",
            fontFamily: "inherit",
          }}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: 15 }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            flex: 1,
            padding: "12px 0",
            border: "2px solid #FF6600",
            background: "white",
            color: "#FF6600",
            borderRadius: 25,
            cursor: "pointer",
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          Go Back
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          style={{
            flex: 1,
            padding: "12px 0",
            border: "none",
            background: loading ? "#ccc" : "#FF6600",
            color: "white",
            borderRadius: 25,
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <FaSpinner style={{ animation: "spin 1s linear infinite" }} />
              Creating...
            </span>
          ) : "Create Road Plan"}
        </button>
      </div>
    </div>
    <style>{`
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `}</style>
    </>
  );
}

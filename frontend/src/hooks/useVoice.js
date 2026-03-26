import { useState, useRef, useEffect } from "react";

export function useVoice() {
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  // Initialize speech recognition once
  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();

      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-NZ"; // New Zealand English
    }
  }, []);

  // Helper function to get best female voice
  const getFemaleVoice = () => {
    const voices = window.speechSynthesis.getVoices();

    // Preferred female voice names (in order of preference)
    const preferredNames = [
      "Samantha", // macOS - very natural
      "Microsoft Zira", // Windows - good quality
      "Google UK English Female",
      "Google US English Female",
      "Karen", // macOS
      "Victoria", // macOS
      "Microsoft Hazel", // Windows UK
      "Fiona", // macOS Scottish
      "female", // Generic search
    ];

    // Try to find preferred voices first
    for (const preferred of preferredNames) {
      const voice = voices.find(
        (v) =>
          v.name.includes(preferred) &&
          (v.lang.startsWith("en-") || v.lang === "en"),
      );
      if (voice) return voice;
    }

    // Fallback: Find any English female voice
    const femaleVoice = voices.find(
      (v) =>
        (v.lang.startsWith("en-") || v.lang === "en") &&
        (v.name.toLowerCase().includes("female") ||
          v.name.toLowerCase().includes("woman")),
    );

    if (femaleVoice) return femaleVoice;

    // Last resort: First English voice
    return voices.find((v) => v.lang.startsWith("en-")) || voices[0];
  };

  // Text-to-Speech (Zina speaks)
  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      // Get female voice
      const voice = getFemaleVoice();
      if (voice) {
        utterance.voice = voice;
        console.log("Using voice:", voice.name); // Debug - see which voice is used
      }

      // Voice settings - friendly and warm
      utterance.rate = 0.95; // Slightly slower for clarity
      utterance.pitch = 1.15; // Higher pitch (more feminine)
      utterance.volume = 1.0; // Full volume

      setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  // Speech-to-Text (You speak to Zina)
  const startListening = (onResult) => {
    const recognition = recognitionRef.current;

    if (!recognition) {
      console.warn("Speech recognition not supported");
      return;
    }

    // Set up event handlers BEFORE starting
    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    // Start recognition
    try {
      recognition.start();
    } catch (error) {
      console.error("Failed to start recognition:", error);
      setListening(false);
    }
  };

  const stopListening = () => {
    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.stop();
      } catch (error) {
        console.error("Error stopping recognition:", error);
      }
      setListening(false);
    }
  };

  return {
    // Text-to-speech
    speak,
    stopSpeaking,
    speaking,
    // Speech-to-text
    startListening,
    stopListening,
    listening,
    isSupported:
      "webkitSpeechRecognition" in window || "SpeechRecognition" in window,
  };
}

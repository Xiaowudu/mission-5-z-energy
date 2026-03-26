const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const router = express.Router();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY);
const model = genAI.getGenerativeModel({
  model: process.env.AI_MODEL || "gemini-2.5-flash",
});

// Chat endpoint
router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Generate response using Gemini
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text });
  } catch (error) {
    console.error("AI Chat Error:", error);
    res.status(500).json({ error: "Failed to generate AI response" });
  }
});

// Brief/Road trip planning endpoint
router.post("/brief", async (req, res) => {
  try {
    const { destination, dates, preferences } = req.body;

    const prompt = `Create a road trip plan to ${destination} for ${dates}. Preferences: ${preferences}. Include suggested stops, fuel stations, and travel tips.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text });
  } catch (error) {
    console.error("AI Brief Error:", error);
    res.status(500).json({ error: "Failed to generate road trip plan" });
  }
});

module.exports = router;

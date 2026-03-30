const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY);
const model = genAI.getGenerativeModel({
  model: process.env.AI_MODEL || "gemini-2.5-flash",
});

const ZINA_SYSTEM_PROMPT = `You are Zina, Z Energy's friendly AI road trip assistant for New Zealand. STRICT RULES: Keep ALL responses to 2-3 sentences maximum. Never use markdown formatting. No asterisks, no bullet points, no headers, no bold text. Write in plain conversational English only. Be warm, helpful and concise. If someone asks a complex question, give the key answer briefly and offer to go deeper if they want more.`;

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    const prompt = `${ZINA_SYSTEM_PROMPT}\n\nUser: ${message}\n\nZina:`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    res.json({ response: text });
  } catch (error) {
    console.error("AI Chat Error:", error);
    res.status(500).json({ error: "Failed to generate AI response" });
  }
});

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

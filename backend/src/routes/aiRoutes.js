import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY);

// POST /api/ai/chat - Handle chat messages with real AI
router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Get Gemini model
    const model = genAI.getGenerativeModel({ model: process.env.AI_MODEL });

    // Create prompt with Z Energy context
    const prompt = `You are Zina, a helpful AI assistant for Z Energy, a New Zealand fuel station company. 
Answer the following question in a friendly, helpful way:

${message}`;

    // Generate response
    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();

    res.json({
      response: aiResponse,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("AI error:", error);
    res.status(500).json({
      error: "Failed to get AI response",
      details: error.message,
    });
  }
});

// POST /api/ai/brief - Handle road trip brief submissions
router.post("/brief", async (req, res) => {
  try {
    const {
      startLocation,
      destination,
      date,
      routePreference,
      includes,
      notes,
    } = req.body;

    if (!startLocation || !destination) {
      return res.status(400).json({
        error: "Start location and destination are required",
      });
    }

    // Get Gemini model
    const model = genAI.getGenerativeModel({ model: process.env.AI_MODEL });

    // Create detailed prompt for road trip planning
    const prompt = `You are Zina, Z Energy's AI assistant. Create a detailed road trip plan:

From: ${startLocation}
To: ${destination}
Date: ${date || "Not specified"}
Route Preference: ${routePreference || "Balanced"}
Include: ${includes ? includes.join(", ") : "Standard stops"}
Additional Notes: ${notes || "None"}

Provide a helpful road trip plan including:
1. Recommended Z Energy stations along the route
2. Estimated travel time
3. Suggested stops for fuel, food (if requested)
4. Any tips for the journey`;

    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();

    res.json({
      plan: aiResponse,
      details: {
        from: startLocation,
        to: destination,
        date: date,
        route: routePreference,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Brief AI error:", error);
    res.status(500).json({
      error: "Failed to generate road trip plan",
      details: error.message,
    });
  }
});

export default router;

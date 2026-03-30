import { GoogleGenerativeAI } from "@google/generative-ai";

export const ask = async (prompt) => {
  const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY);

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    return response;
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw new Error("AI service failed: " + err.message);
  }
};

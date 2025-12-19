import { GoogleGenAI } from "@google/genai";
import { Plan } from "../types";

const apiKey = process.env.API_KEY || ''; 
// Note: In a real app, handle missing API key gracefully. 
// For this demo, we assume the environment injects it or we fail gracefully if missing.

const ai = new GoogleGenAI({ apiKey });

export const getPlanRecommendation = async (
  query: string,
  availablePlans: Plan[]
): Promise<string> => {
  if (!apiKey) {
    return "AI features are currently unavailable (Missing API Key).";
  }

  try {
    const plansContext = availablePlans.map(p => 
      `ID: ${p.id}, Price: ₹${p.price}, Data: ${p.data}, Validity: ${p.validity}, Desc: ${p.description}`
    ).join('\n');

    const prompt = `
      You are a helpful mobile recharge assistant. 
      User Query: "${query}"
      
      Here are the available plans:
      ${plansContext}

      Based on the user's query, recommend the best 1 or 2 plans from the list. 
      Explain briefly why they fit. Be concise. 
      Format the output as a simple text response.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "I couldn't find a specific plan for that, please browse the categories.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the AI assistant right now.";
  }
};

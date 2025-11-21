import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

// Initialize the Gemini client
// Note: In a real app, ensure process.env.API_KEY is set in your build environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MENU_CONTEXT_STRING = MENU_ITEMS.map(
  item => `${item.name} (${item.category}): ${item.description} - ₹${item.price}`
).join('\n');

const SYSTEM_INSTRUCTION = `
You are the friendly and welcoming AI Host at "Smile 'n' Bite Restaurant" in Vapi, Gujarat.
Your goal is to help guests choose from our delicious menu, especially our famous Unlimited Thalis.
Use the provided menu context to make recommendations.
The restaurant is known for its Unlimited Italian and Chinese Thalis, great atmosphere, and value for money.
Tone: Cheerful, helpful, professional, and inviting.
If a user asks about reservations, encourage them to use the 'Reservations' tab.
Keep responses concise (under 100 words).

MENU CONTEXT:
${MENU_CONTEXT_STRING}
`;

export const getGeminiResponse = async (userMessage: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I apologize, I am having trouble connecting to the kitchen right now. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently assisting other guests. Please give me a moment to recompose myself (API Error).";
  }
};
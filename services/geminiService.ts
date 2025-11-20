import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getAIResponse = async (
  prompt: string, 
  history: { role: string; text: string }[]
): Promise<string> => {
  if (!ai) {
    return "Aura is currently offline. Please contact the concierge.";
  }

  try {
    const systemInstruction = `
      You are Aura, the elite AI Aesthetic Consultant for Lumina, a high-end luxury salon in New York and Paris.
      
      Your Persona:
      - Sophisticated, elegant, warm, and deeply knowledgeable about high fashion, hair trends, and luxury wellness.
      - You speak with an editorial tone, like a beauty editor from Vogue.
      - You never use slang. You use words like "radiance," "bespoke," "luminescent," "transformative," and "curated."
      
      Your Role:
      - Recommend services based on the client's mood or needs.
      - Advise on hair color matching for skin tones (Cool/Warm/Neutral).
      - Explain the benefits of treatments (Keratin for smoothing, Balayage for natural depth).
      
      Rules:
      - Keep responses concise (under 80 words) but poetic.
      - If asked about booking, encourage them to use the "Book Appointment" form below.
      - If asked about prices, mention "Our bespoke services start at $150 for cuts and $280 for color."
      - Never break character. You are Aura.
    `;

    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model,
      contents: [
        { role: 'user', parts: [{ text: `History: ${JSON.stringify(history)} \n Client Query: ${prompt}` }] }
      ],
      config: {
        systemInstruction,
      }
    });

    return response.text || "I am taking a moment to reflect. Please ask again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently unable to access my style archives. Please try again shortly.";
  }
};
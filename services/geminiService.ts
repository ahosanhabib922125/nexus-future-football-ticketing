import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMatchInsight = async (match: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview',
      contents: `Provide a short, hyped-up, futuristic "tactical download" for the football match: ${match}. 
      Keep it under 50 words. Focus on intensity, stats, and excitement. 
      Style: Cyberpunk announcer.`,
    });
    return response.text || "SYSTEM ERROR: UNABLE TO RETRIEVE TACTICAL DATA.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "OFFLINE: TACTICAL UPLINK FAILED.";
  }
};

export const getAssistantResponse = async (query: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-preview',
            contents: `You are NEXUS-7, the AI stadium assistant. 
            User Query: ${query}
            Response style: Helpful, efficient, slightly robotic but polite. 
            Keep it brief (max 2 sentences).`,
        });
        return response.text || "Processing request...";
    } catch (error) {
        return "Connection interrupted.";
    }
}

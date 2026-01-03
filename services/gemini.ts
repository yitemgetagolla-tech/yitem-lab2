
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateModuleDescription = async (title: string, subtitle: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a short, engaging description (max 2 sentences) for a kids' educational module titled "${title}" with the subtitle "${subtitle}". Focus on curious children aged 5-7. Keep it calm and simple.`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Explore the wonders of engineering and nature in this interactive module.";
  }
};

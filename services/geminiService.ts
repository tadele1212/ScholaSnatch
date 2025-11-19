import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SearchCriteria, Scholarship, NewsItem } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for structured scholarship data
const scholarshipSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      provider: { type: Type.STRING },
      country: { type: Type.STRING },
      amount: { type: Type.STRING },
      deadline: { type: Type.STRING, description: "Format as YYYY-MM-DD or 'Rolling'" },
      status: { 
        type: Type.STRING, 
        enum: ["OPEN", "OPENING_SOON", "CLOSED"] 
      },
      description: { type: Type.STRING },
      fieldOfStudy: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING } 
      },
      degreeLevel: { type: Type.STRING }
    },
    required: ["title", "provider", "country", "amount", "deadline", "status", "description", "fieldOfStudy", "degreeLevel"]
  }
};

export const searchScholarships = async (criteria: SearchCriteria): Promise<Scholarship[]> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Act as a comprehensive global scholarship database.
      Find scholarships matching these criteria:
      - Degree Level: ${criteria.degreeLevel}
      - Field of Study: ${criteria.fieldOfStudy}
      - Target Country: ${criteria.targetCountry || "Any"}

      Provide a mix of currently OPEN scholarships and those OPENING SOON.
      Focus on prestigious and high-value opportunities.
      Return at least 6 results.
    `;

    const response = await genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: scholarshipSchema,
        temperature: 0.3, // Lower temperature for more factual/consistent results
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as Scholarship[];
      return data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching scholarships:", error);
    return [];
  }
};

export const getLiveScholarshipNews = async (): Promise<NewsItem | null> => {
  try {
    // Use search grounding to get real-time news
    const model = "gemini-2.5-flash";
    const prompt = "What are the most recent major international scholarship announcements or openings released in the last month? List 3-4 key updates with specific deadlines if available.";

    const response = await genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    const text = response.text;
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    if (!text) return null;

    return {
      text,
      sources: chunks
    };
  } catch (error) {
    console.error("Error fetching live news:", error);
    return null;
  }
};

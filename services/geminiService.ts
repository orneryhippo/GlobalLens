
import { GoogleGenAI, Type } from "@google/genai";
import { Category, CountryInsight } from "../types";

export const fetchCountryInsight = async (countryName: string, category: Category): Promise<CountryInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide critical ${category} data for the country: ${countryName}. 
    Focus on up-to-date and significant metrics. 
    Ensure the response is detailed but concise.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          countryName: { type: Type.STRING },
          category: { type: Type.STRING },
          summary: { type: Type.STRING, description: "A high-level summary of the current situation." },
          details: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING, description: "Metric name (e.g. GDP Growth, Literacy Rate)" },
                value: { type: Type.STRING, description: "The value of the metric" },
                description: { type: Type.STRING, description: "Brief context for this metric" }
              },
              required: ["label", "value"]
            }
          }
        },
        required: ["countryName", "category", "summary", "details"]
      }
    }
  });

  try {
    const text = response.text;
    return JSON.parse(text) as CountryInsight;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Failed to load global data insight.");
  }
};

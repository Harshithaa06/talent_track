import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeResume = async (resumeText: string, jobDescription: string) => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are an expert career coach. Analyze the following resume content against the job description.
      
      Job Description:
      ${jobDescription}

      Resume Content:
      ${resumeText}

      Please provide a response in JSON format with the following structure:
      {
        "score": number (0-100),
        "keyMatches": string[],
        "missingKeywords": string[],
        "improvements": string[],
        "summary": string
      }
      Do not include markdown formatting like \`\`\`json. Just return the raw JSON string.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error analyzing resume:", error);
    throw error;
  }
};
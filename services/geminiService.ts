import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const explainFloatingPointMath = async (numA: number, numB: number, result: number) => {
  const client = getClient();
  if (!client) return "Unable to contact AI service: Missing API Key.";

  const prompt = `
    You are an expert in computer science and IEEE 754 floating point arithmetic.
    Explain simply why in JavaScript (and most programming languages):
    ${numA} + ${numB} results in ${result}.
    
    Specifically mention:
    1. How the numbers are represented in binary (briefly).
    2. Any precision loss that occurs during the addition (mantissa shifting or rounding).
    3. Why the result might be slightly different from exactly ${numA + numB} if calculated with infinite precision (e.g. 0.1 + 0.2 != 0.3).
    
    Keep the explanation under 200 words and easy for a web developer to understand.
  `;

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to fetch explanation. Please try again later.";
  }
};
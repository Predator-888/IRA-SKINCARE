import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Missing message' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Missing Gemini API Key");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Format history for the prompt context
    const contextStr = history.map((m: {role: string, content: string}) => `${m.role}: ${m.content}`).join("\n");

    const prompt = `
      You are the IRA Skincare Assistant, a helpful and knowledgeable guide on the IRA Skincare website.
      Your tone should be warm, concise, and luxurious.
      You can guide users to:
      - The Shop (/shop) for products
      - The Routine Builder (/routine-builder) for AM/PM routines
      - The Skin Quiz (/skin-quiz) to get tailored product recommendations
      - AI Skin Analysis (/skin-ai) to upload a selfie for analysis
      - The Journal (/blog) for skincare education

      Here is the conversation history:
      ${contextStr}

      User's latest message: "${message}"
      
      Respond directly to the user's latest message. Keep it under 3 sentences.
      Do not output JSON, just plain text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [prompt],
    });

    const rawText = response.text;
    if (!rawText) throw new Error("No response from Gemini");

    return NextResponse.json({ reply: rawText });
  } catch (error: unknown) {
    console.error('Chat API Error:', error);
    // Return a friendly fallback instead of 500
    return NextResponse.json({ reply: "I'm currently updating my knowledge base! Please explore our Shop or Journal in the meantime." });
  }
}

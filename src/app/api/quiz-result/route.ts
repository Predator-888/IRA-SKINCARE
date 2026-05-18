import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { products } from '@/lib/data/products';

export async function POST(req: Request) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let answers: any = {};
  try {
    const body = await req.json();
    answers = body.answers;

    if (!answers) {
      return NextResponse.json({ error: 'Missing answers' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Missing Gemini API Key");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `
      You are an expert dermatologist for IRA Skincare. Analyze the following user profile based on their quiz answers:
      ${JSON.stringify(answers)}
      
      Based on this profile, provide:
      1. A short, unique, highly personalized piece of lifestyle and skincare advice (about 2-3 sentences). Focus on how their specific diet, water intake, environment, or stress levels are impacting their primary concern.
      2. Identify their exact skin type string (e.g., "Combination/Oily", "Dry/Sensitive").
      3. Recommend exactly 3 products from our catalog that best fit their needs.
      
      Here is our product catalog:
      ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, price: p.price, image: p.image, slug: p.slug, concerns: p.concerns, type: p.skinType })))}
      
      Return ONLY valid JSON matching this structure:
      {
        "skinType": "Skin type string",
        "focus": "Their primary focus based on concerns",
        "lifestyleAdvice": "The unique advice paragraph",
        "routine": [
           { "id": "prod_1", "name": "Product Name", "price": 45, "image": "...", "slug": "..." },
           ... 3 items total
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [prompt],
      config: {
        responseMimeType: "application/json",
      }
    });

    const rawText = response.text;
    if (!rawText) throw new Error("No response from Gemini");

    let parsedResult;
    try {
      parsedResult = JSON.parse(rawText.replace(/```json/g, '').replace(/```/g, '').trim());
      return NextResponse.json(parsedResult);
    } catch {
      throw new Error("Failed to parse Gemini response");
    }
  } catch (error: unknown) {
    console.error('Quiz AI Error (falling back to local logic):', error);
    
    // Fallback logic if AI fails (e.g., API key missing)
    const isOily = answers?.feeling?.includes("Oily");
    
    // Pick some products from catalog safely
    const cleanser = products.find(p => p.name.toLowerCase().includes('cleanser')) || products[0];
    const serum = products.find(p => p.name.toLowerCase().includes('serum')) || products[1];
    const moisturizer = products.find(p => p.name.toLowerCase().includes('cream')) || products[2];

    return NextResponse.json({
      skinType: isOily ? "Combination/Oily" : "Dry/Normal",
      focus: answers.concern || "Overall Skin Health",
      lifestyleAdvice: "Drink more water and prioritize sleep to help your skin barrier recover naturally. Your diet and environment play a crucial role in maintaining your skin's health.",
      routine: [
        { id: cleanser.id, name: cleanser.name, price: cleanser.price, image: cleanser.image, slug: cleanser.slug },
        { id: serum.id, name: serum.name, price: serum.price, image: serum.image, slug: serum.slug },
        { id: moisturizer.id, name: moisturizer.name, price: moisturizer.price, image: moisturizer.image, slug: moisturizer.slug }
      ]
    });
  }
}

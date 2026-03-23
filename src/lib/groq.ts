import Groq from 'groq-sdk';
import type { PaletteData } from '../types';

export async function generatePalette(prompt: string, apiKey?: string): Promise<PaletteData> {
  const key = apiKey || import.meta.env.VITE_GROQ_API_KEY;
  if (!key) {
    throw new Error("No Groq API key found. Please provide one in the Settings.");
  }

  const groq = new Groq({ 
    apiKey: key,
    dangerouslyAllowBrowser: true // Allowed for BYOK frontend patterns
  });

  const systemInstruction = `You are a professional color theorist and brand designer. 
A user will describe their project. You will generate a cohesive color palette in valid JSON format of EXACTLY 5 colors tailored to that project's tone, industry, audience, and emotional intent.
Make the palette feel intentional, not generic. Avoid clichés.

You must return ONLY a JSON object exactly matching this structure, with no extra text or markdown outside of it:
{
  "project_name": "A 2-3 word concise, creative title for this project based on the user's prompt (like how AI chats are named)",
  "palette_name": "A creative, sophisticated name for the palette",
  "rationale": "A one sentence explanation of the overall mood.",
  "colors": [
    {
      "name": "A creative name for the color (e.g. Slate Anchor)",
      "hex": "The hex code (e.g. #2E3440)",
      "role": "The primary role (Primary, Secondary, Accent, Background, Text, Surface)",
      "psychology": "1-2 sentences on why this color psychologically fits the project."
    }
  ]
}`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: systemInstruction },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const responseText = response.choices[0]?.message?.content;
  if (!responseText) {
    throw new Error("Empty response from Groq");
  }

  return JSON.parse(responseText) as PaletteData;
}

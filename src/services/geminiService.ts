/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { AdCopy, AdCampaign } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAdContent(productName: string, description: string): Promise<Partial<AdCampaign>> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Generate creative advertising content for a product.
    Product Name: ${productName}
    Description: ${description}
    
    You must provide:
    1. Compelling ad copy (headline, subheadline, call to action, tagline).
    2. A professional color palette (hex codes for primary, secondary, and text colors).
    3. A detailed image generation prompt for a high-quality product showcase background.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          copy: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              subheadline: { type: Type.STRING },
              cta: { type: Type.STRING },
              tagline: { type: Type.STRING },
            },
            required: ["headline", "subheadline", "cta", "tagline"],
          },
          colors: {
            type: Type.OBJECT,
            properties: {
              primary: { type: Type.STRING },
              secondary: { type: Type.STRING },
              text: { type: Type.STRING },
            },
            required: ["primary", "secondary", "text"],
          },
          imagePrompt: { type: Type.STRING },
        },
        required: ["copy", "colors", "imagePrompt"],
      },
    },
  });

  const data = JSON.parse(response.text);
  
  return {
    productName,
    description,
    copy: data.copy,
    primaryColor: data.colors.primary,
    secondaryColor: data.colors.secondary,
    textColor: data.colors.text,
    imageUrl: data.imagePrompt, // Temporary storage for prompt
  };
}

export async function generateProductImage(prompt: string): Promise<string> {
  const model = "gemini-2.5-flash-image";
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { text: prompt + ", professional studio lighting, 4k, advertising photography, clean minimalist background" },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to generate image");
}

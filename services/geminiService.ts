import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getAIProductRecommendation = async (query: string, products: Product[]): Promise<string[]> => {
  if (!apiKey) return [];

  const productListContext = products.map(p => 
    `ID: ${p.id}, Title: ${p.title}, Category: ${p.category}, Price: ${p.price}`
  ).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        You are an intelligent shopping assistant for an online store.
        User Query: "${query}"
        
        Here is our product catalog:
        ${productListContext}
        
        Task: Select the IDs of the products that best match the user's query. 
        Return a JSON object with a property "productIds" which is an array of strings.
        If no products are relevant, return an empty array.
        Also provide a short "reasoning" string explaining why these were chosen.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            reasoning: { type: Type.STRING }
          }
        }
      }
    });

    const json = JSON.parse(response.text || '{}');
    return json.productIds || [];
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
};

export const generateProductSalesPitch = async (product: Product): Promise<string> => {
  if (!apiKey) return "Great product with amazing features!";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Write a short, punchy, persuasive sales description (max 50 words) for this product. 
        Use emojis. Make it sound like a "Must Buy" deal on AliExpress.
        
        Product: ${product.title}
        Category: ${product.category}
        Price: $${product.price}
      `,
    });
    return response.text || "Best deal of the year! 🔥";
  } catch (error) {
    console.error("Gemini Description Error:", error);
    return "Limited time offer! Get yours now.";
  }
};

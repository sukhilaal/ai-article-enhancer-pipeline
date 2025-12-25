
import { GoogleGenAI } from "@google/genai";
import { GroundingSource } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  /**
   * Performs Google Search to find top articles and rewrite the content
   */
  async researchAndRewrite(title: string, originalContent: string): Promise<{
    refinedContent: string;
    references: GroundingSource[];
  }> {
    const prompt = `
      I have an original article titled "${title}".
      
      TASK:
      1. Search Google for this title to find the top-ranking blog posts or articles.
      2. Analyze the first two relevant external blog/article results to understand their tone, formatting (e.g., use of bullet points, subheadings, depth), and key information.
      3. Rewrite the original article provided below to match the quality, formatting style, and depth of these top-ranking results.
      4. Ensure the new content is SEO-friendly and highly engaging.
      5. DO NOT copy the content directly, but synthesize the best parts of the top results into a unique version.
      
      ORIGINAL CONTENT:
      ${originalContent}
      
      OUTPUT REQUIREMENTS:
      - Provide only the refined article content in Markdown.
      - Do not include meta-talk.
    `;

    const response = await this.ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const refinedContent = response.text || "Failed to generate content.";
    
    // Extract references from grounding metadata
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const references: GroundingSource[] = chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || 'External Reference',
        uri: chunk.web?.uri || '',
      }))
      .slice(0, 2); // Get top 2 as requested

    return {
      refinedContent,
      references
    };
  }
}

export const geminiService = new GeminiService();

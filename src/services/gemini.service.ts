import { Injectable } from '@angular/core';
import { GoogleGenAI, Type, SchemaType } from "@google/genai";

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] || '' });
  }

  async generateFlowchartData(prompt: string): Promise<any> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Create a logical flowchart process based on this user description: "${prompt}".
                   Return a list of steps. Each step should have a short title, a brief description, and an icon name (choose from 'user', 'server', 'database', 'mail', 'check', 'settings').
                   Limit to 4-6 steps maximum.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    icon: { type: Type.STRING }
                  },
                  required: ["id", "title", "description", "icon"]
                }
              }
            }
          }
        }
      });

      const text = response.text();
      if (!text) return { steps: [] };
      return JSON.parse(text);
    } catch (error) {
      console.error('Gemini API Error:', error);
      // Fallback data in case of error/no key to prevent app crash
      return {
        steps: [
          { id: 1, title: 'Error', description: 'Could not generate flow. Check API Key.', icon: 'settings' }
        ]
      };
    }
  }
}
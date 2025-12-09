import { GoogleGenAI } from "@google/genai";
import { JournalEntry, InventoryItem } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

export const analyzeFinancialHealth = async (
  entries: JournalEntry[], 
  inventory: InventoryItem[]
): Promise<string> => {
  if (!apiKey) return "API Key is missing. Please configure the environment.";

  try {
    const summary = {
      totalEntries: entries.length,
      recentTransactions: entries.slice(0, 10),
      lowStockItems: inventory.filter(i => i.quantity <= i.reorderLevel).map(i => i.name)
    };

    const prompt = `
      You are an expert Accounting Professor and ERP Consultant. 
      Analyze the following summarized financial and inventory data for "Adam.R Corp".
      
      Data:
      ${JSON.stringify(summary, null, 2)}
      
      Provide a concise, executive summary (max 3 paragraphs) covering:
      1. Financial liquidity observations based on transaction volume.
      2. Inventory risks (specifically mentioning low stock items).
      3. Strategic recommendation for the CFO.
      
      Tone: Professional, Insightful, "Mewah" (Sophisticated).
      Format: Markdown.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Analysis could not be generated at this time.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "An error occurred while generating the financial analysis.";
  }
};

export const chatWithERP = async (
  message: string, 
  contextData: string
): Promise<string> => {
  if (!apiKey) return "API Key is missing.";

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
        System Instruction: You are the AI Engine of Adam.R ERP. You speak with the authority of a Tenured Accounting Professor.
        Current System Context: ${contextData}
        
        User Query: ${message}
        
        Answer concisely and professionally.
      `,
    });
    return response.text || "I am processing that request but received no output.";
  } catch (error) {
    return "I encountered a system error processing your request.";
  }
};
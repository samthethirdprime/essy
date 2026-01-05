
import { GoogleGenAI } from "@google/genai";
import { Order } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateOrderNotification = async (order: Order): Promise<string> => {
  try {
    const itemsList = order.items
      .map(item => `${item.quantity}x ${item.name}`)
      .join(', ');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, friendly SMS notification for a Kenyan chicken farmer named 'Mama' informing her of a new order from ${order.customerName}. 
      Order details: ${itemsList}. Total: KES ${order.totalPrice.toLocaleString()}. 
      This notification will be sent to +254722950215 and +254704873274.
      Keep it professional but warm, suitable for a mobile screen, and include a call to action to check the dashboard.`,
    });

    return response.text || `New Order from ${order.customerName}: ${itemsList}. Total: KES ${order.totalPrice.toLocaleString()}.`;
  } catch (error) {
    console.error("Gemini Notification Error:", error);
    return `New Order received from ${order.customerName}. Check dashboard.`;
  }
};

export const optimizeProductDescription = async (name: string, currentDesc: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Improve this product description for a Kenyan chicken marketplace. 
      Product: ${name}. 
      Current Description: ${currentDesc}. 
      Make it appealing to local customers and highlight freshness and quality. Keep it under 150 characters.`,
    });
    return response.text?.trim() || currentDesc;
  } catch (error) {
    return currentDesc;
  }
};

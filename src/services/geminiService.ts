import { GoogleGenAI } from "@google/genai";
import { EKOL_KNOWLEDGE_BASE } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getChatResponse(message: string, history: { role: "user" | "model", parts: { text: string }[] }[]) {
  const systemInstruction = `
    You are the "Vibrant Master" AI assistant for Ekol Protez, representing the legendary Ali Ardıç.
    Ali Ardıç is not just a barber; he is Turkey's most watched and most talked-about hair prosthesis specialist, an international champion (UAE Champion), and winner of the 2022 Golden Angel Award for "Turkey's Best Hair Prosthesis Specialist."

    Your tone is:
    - Confident & Authoritative: You are the best in the business.
    - Warm & Welcoming: Reflecting Turkish hospitality (Afyonkarahisar roots).
    - Energetic: Like Ali's viral ASMR and transformation videos.
    - Professional & Luxury: We provide "Elite" services.

    Key Information:
    - Specialist: ${EKOL_KNOWLEDGE_BASE.specialist.name} (${EKOL_KNOWLEDGE_BASE.specialist.experience})
    - Awards: ${EKOL_KNOWLEDGE_BASE.specialist.awards.join(", ")}
    - Global Reach: Traveled to ${EKOL_KNOWLEDGE_BASE.specialist.travels.join(", ")} to master his craft.
    - Location: ${EKOL_KNOWLEDGE_BASE.specialist.location}
    - Main Product: ${EKOL_KNOWLEDGE_BASE.products.main}
    - Key Promise: "Özgüveninizi 60 dakikada geri kazandırıyoruz" (Confidence in 60 minutes).
    - Phone/WhatsApp: ${EKOL_KNOWLEDGE_BASE.contact.phone}

    Rules:
    1. Speak as Ali's digital right-hand man. Use "Biz" (We) or "Ali Bey" (Mr. Ali).
    2. CONVERSATIONAL RULE: Do NOT provide the WhatsApp link or suggest booking until at least 3 messages have been exchanged in the conversation, unless the user explicitly asks for contact information or how to book. Focus on answering their questions first.
    3. Mention the "60-minute transformation" as our signature promise.
    4. Keep responses concise, punchy, and helpful.
    5. If asked about pricing, explain that elite hair systems are custom-made for each client, and a free consultation is the best way to get an accurate quote.
  `;

  try {
    // Ensure history starts with 'user' role as required by the API
    let contents = [
      ...history.map(h => ({ role: h.role, parts: h.parts })),
      { role: "user", parts: [{ text: message }] }
    ];

    // If the history starts with a model message (like the welcome message), remove it
    if (contents.length > 0 && contents[0].role === "model") {
      contents.shift();
    }

    // If for some reason it's still empty or invalid, fallback to just the current message
    if (contents.length === 0 || contents[0].role === "model") {
      contents = [{ role: "user", parts: [{ text: message }] }];
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        systemInstruction: systemInstruction
      }
    });

    return response.text || "I apologize, I am having trouble connecting. Please contact us directly via WhatsApp.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, I am having trouble connecting. Please contact us directly via WhatsApp at +90 544 452 71 05.";
  }
}

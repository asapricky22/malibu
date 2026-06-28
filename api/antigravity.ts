import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required.");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

export default async function handler(req: any, res: any) {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, previousId } = req.body;

    // Strict input type validation & sanitization
    if (typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ error: "Message must be a non-empty string." });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: "Message is too long (maximum 1000 characters)." });
    }
    if (previousId && typeof previousId !== "string") {
      return res.status(400).json({ error: "Invalid previousId format." });
    }

    const ai = getAiClient();

    // Call the Antigravity agent in the remote environment!
    const interaction = await ai.interactions.create({
      agent: "antigravity-preview-05-2026",
      input: message,
      environment: "remote",
      previous_interaction_id: previousId || undefined,
    });

    return res.json({
      success: true,
      interactionId: interaction.id,
      steps: interaction.steps || [],
      outputText: interaction.output_text || ""
    });

  } catch (error: any) {
    console.error("Antigravity Serverless Function Error:", error);
    return res.status(500).json({
      error: error.message || "An error occurred calling the Antigravity agent."
    });
  }
}

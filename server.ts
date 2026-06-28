import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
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

// Simple in-memory rate limiter to prevent API abuse
const rateLimits = new Map<string, { count: number; windowStart: number }>();
const LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 15; // 15 requests per minute

function apiLimiter(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = req.ip || req.headers["x-forwarded-for"]?.toString() || "127.0.0.1";
  const now = Date.now();
  
  const limit = rateLimits.get(ip);
  if (!limit) {
    rateLimits.set(ip, { count: 1, windowStart: now });
    return next();
  }
  
  if (now - limit.windowStart > LIMIT_WINDOW_MS) {
    limit.count = 1;
    limit.windowStart = now;
    return next();
  }
  
  if (limit.count >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }
  
  limit.count++;
  next();
}

// Interactive Endpoint for the remote Antigravity agent
app.post("/api/antigravity", apiLimiter, async (req, res) => {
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

    // Collate the steps to pass the thinking reasoning, tools, and output back to the client
    res.json({
      success: true,
      interactionId: interaction.id,
      steps: interaction.steps || [],
      outputText: interaction.output_text || ""
    });

  } catch (error: any) {
    console.error("Antigravity Server Error:", error);
    res.status(500).json({ 
      error: error.message || "An error occurred calling the Antigravity agent." 
    });
  }
});

async function bootstrap() {
  // Vite middleware setup (if dev mode)
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Malibu Full-Stack Server booted on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
});

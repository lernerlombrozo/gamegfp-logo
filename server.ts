import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Increase request size limits to handle large Base64 image uploads
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Server-side API endpoint for AI SVG Generation / Vectorization
app.post("/api/vectorize", async (req, res) => {
  try {
    const { prompt, image, mimeType } = req.body;

    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured in the server secrets. Please add it in Settings.",
      });
    }

    let contents: any[] = [];

    // System instruction to guide model to output pure, valid, beautiful SVGs
    const systemInstruction = `You are a world-class SVG designer, graphics expert, and code artist.
Your role of generating gorgeous vectors from descriptions or uploaded images is critical.

REQUIREMENTS:
1. Return ONLY high-quality, valid, responsive SVG code wrapped in a clean XML/HTML style.
2. The SVG MUST look stunning and professional, styled with elegant colors, gradients: <linearGradient>, soft neon glows, or precise modern outlines depending on the theme.
3. The SVG must be standalone and scalable, using viewBox (e.g. viewBox="0 0 512 512" or similar) and fit well.
4. Ensure all tags are correctly opened and closed. Avoid using foreignObject.
5. Provide the SVG XML code nested inside an xml code block:
\`\`\`xml
<svg ...>
  ...
</svg>
\`\`\`
Do NOT write conversational text or instructions before or after the block. Give me the SVG immediately.`;

    if (image) {
      // Clean base64 header if present
      const cleanBase64 = image.replace(/^data:image\/\w+;base64,/, "");
      contents.push({
        inlineData: {
          mimeType: mimeType || "image/png",
          data: cleanBase64,
        },
      });
    }

    const userPrompt = prompt || "Analyze this image and recreate a highly polished, stylized SVG vector graphic that accurately matches its theme and lines.";
    contents.push({ text: userPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.4,
      },
    });

    const responseText = response.text || "";

    // Parse out SVG code from markdown blocks
    let svgCode = "";
    const matchXml = responseText.match(/```(?:xml|html|svg)?\s*([\s\S]*?)```/i);
    if (matchXml && matchXml[1]) {
      svgCode = matchXml[1].trim();
    } else {
      // In case the model didn't wrap in double backticks, try to extract from <svg to </svg>
      const matchSvg = responseText.match(/<svg[\s\S]*<\/svg>/i);
      if (matchSvg) {
        svgCode = matchSvg[0].trim();
      } else {
        svgCode = responseText.trim();
      }
    }

    res.json({
      success: true,
      svgCode: svgCode,
      rawOutput: responseText,
    });
  } catch (error: any) {
    console.error("Vectorization error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "An error occurred during SVG vectorization.",
    });
  }
});

// Vite or Static Assets handling
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    // Dynamically import Vite only in development mode
    const { createServer: createViteServer } = await import("vite");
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
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

setupServer();

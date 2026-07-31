import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client safely (lazy or direct with check)
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", company: "Pearl Trinity Sdn. Bhd." });
});

// Consultation submission endpoint
app.post("/api/consultation", (req, res) => {
  const { name, email, company, service, message, phone } = req.body;
  if (!name || !email || !service) {
    return res.status(400).json({ error: "Missing required fields (name, email, service)." });
  }

  // Simulate storing and dispatching confirmation
  console.log("New Consultation Submission:", { name, email, company, service, phone, message });
  
  res.json({
    success: true,
    message: "Consultation request received successfully. Pearl Trinity team will contact you within 24 hours.",
    ticketId: `PT-${Math.floor(100000 + Math.random() * 900000)}`
  });
});

// AI Project Scope & Estimator Endpoint using Gemini 3.6 Flash
app.post("/api/estimate", async (req, res) => {
  try {
    const { projectName, projectType, description, timeline, budgetRange } = req.body;
    
    if (!projectType || !description) {
      return res.status(400).json({ error: "Project type and description are required." });
    }

    const ai = getGenAI();
    const prompt = `You are a senior technical architect and digital transformation consultant at Pearl Trinity Sdn. Bhd., a premier software development and AI innovation company in Malaysia.
    
    Analyze the following client project inquiry and generate a professional, structured JSON proposal recommendation:
    - Project Name: ${projectName || 'Custom Digital Solution'}
    - Project Category: ${projectType}
    - Client Description: ${description}
    - Preferred Timeline: ${timeline || 'Standard (3-6 months)'}
    - Budget Range: ${budgetRange || 'Flexible'}

    Provide response strictly in JSON format with the following keys:
    1. executiveSummary (string, 2 sentences)
    2. recommendedTechStack (array of strings, e.g. ["React", "Node.js", "PostgreSQL", "Cloud Run", "OpenAI/Gemini API"])
    3. architecturalHighlights (array of 3 short bullet points)
    4. estimatedTimelineWeeks (number or range string)
    5. estimatedCostMYR (string range in MYR, e.g. "RM 45,000 - RM 80,000")
    6. keyPhases (array of objects with { phaseName, duration, description })
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    let resultJson;
    try {
      resultJson = JSON.parse(response.text || "{}");
    } catch (e) {
      resultJson = {
        executiveSummary: "Pearl Trinity will engineer a scalable, secure, and future-proof digital solution tailored to your exact organizational goals.",
        recommendedTechStack: ["React 19", "Node.js", "Express", "PostgreSQL", "Cloud Infrastructure"],
        architecturalHighlights: ["Modular service architecture", "Enterprise-grade security", "High availability cloud deployment"],
        estimatedTimelineWeeks: "12-16 Weeks",
        estimatedCostMYR: "RM 50,000 - RM 95,000",
        keyPhases: [
          { phaseName: "Discover", duration: "2 Weeks", description: "Requirement analysis and system scoping." },
          { phaseName: "Design", duration: "3 Weeks", description: "UI/UX wireframing and architecture design." },
          { phaseName: "Develop", duration: "7 Weeks", description: "Agile coding and API integration." },
          { phaseName: "Deliver", duration: "2 Weeks", description: "Quality assurance, testing, and deployment." }
        ]
      };
    }

    res.json({ success: true, proposal: resultJson });
  } catch (err: any) {
    console.error("Gemini estimation error:", err);
    res.status(500).json({ error: err.message || "Failed to generate AI estimate." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Pearl Trinity server running on http://localhost:${PORT}`);
  });
}

startServer();

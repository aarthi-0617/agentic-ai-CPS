import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// -------------------------------------------------------------
// Agent 1: Skill Auditor Agent
// -------------------------------------------------------------
app.post("/api/agents/audit-skills", async (req, res) => {
  try {
    const { rawInput, inputType = "resume" } = req.body;
    if (!rawInput || typeof rawInput !== "string" || !rawInput.trim()) {
      return res.status(400).json({ error: "rawInput text is required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are the Skill Auditor Agent, the first agent in a 4-agent Career Planning System.
Your job is to thoroughly inspect the candidate's input (${inputType}: resume, LinkedIn profile, or raw experience).
Extract their core strengths, technical abilities, soft skills, domain expertise, key achievements, and estimate their professional baseline score (0-100).
Provide an objective, structured assessment of their current starting point without bias or fluff.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Perform a skill audit on this candidate's information:\n\n${rawInput}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Professional summary baseline" },
            coreStrengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Key professional strengths",
            },
            technicalAbilities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  level: { type: Type.STRING, description: "Beginner, Intermediate, Advanced, or Expert" },
                  category: { type: Type.STRING, description: "e.g., Languages, Frameworks, Cloud, Databases, Analytics" },
                },
                required: ["name", "level", "category"],
              },
            },
            softSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            domainExpertise: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            keyAchievements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            experienceYearsEstimate: { type: Type.NUMBER },
            baselineScore: { type: Type.NUMBER, description: "0-100 score representing candidate profile strength" },
          },
          required: [
            "summary",
            "coreStrengths",
            "technicalAbilities",
            "softSkills",
            "domainExpertise",
            "keyAchievements",
            "experienceYearsEstimate",
            "baselineScore",
          ],
        },
      },
    });

    const resultText = response.text || "{}";
    const skillProfile = JSON.parse(resultText);

    return res.json({ success: true, skillProfile });
  } catch (error: any) {
    console.error("Error in Skill Auditor Agent:", error);
    return res.status(500).json({ error: error.message || "Skill Auditor Agent failed." });
  }
});

// -------------------------------------------------------------
// Agent 2: Gap Analyst Agent
// -------------------------------------------------------------
app.post("/api/agents/analyze-gap", async (req, res) => {
  try {
    const { targetRole, targetIndustry, targetSeniority = "Mid-Senior", skillProfile } = req.body;

    if (!targetRole || !skillProfile) {
      return res.status(400).json({ error: "targetRole and skillProfile are required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are the Gap Analyst Agent, the 2nd agent in the Career Planning System.
Your job is to compare the candidate's existing Skill Profile against real-world industry requirements for the Target Role (${targetRole}) in ${targetIndustry || "Tech"} at ${targetSeniority} level.
Identify:
1. Skills they already possess that match the target role.
2. Critical missing skills (dealbreakers/must-haves).
3. Minor missing skills (nice-to-haves).
4. A match percentage (0-100%).
5. A structured, prioritized list of courses, projects, and certifications to bridge the gaps.
6. A actionable step-by-step roadmap (e.g. Month 1, Month 2, Month 3).
7. High-level strategic advice.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Candidate Profile:\n${JSON.stringify(skillProfile, null, 2)}\n\nTarget Role: ${targetRole}\nTarget Industry: ${targetIndustry}\nTarget Seniority: ${targetSeniority}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            targetRole: { type: Type.STRING },
            targetIndustry: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER, description: "0-100 match percentage score" },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            criticalGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            minorGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            learningPath: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, description: "Course, Project, Certification, Book, or Skill" },
                  title: { type: Type.STRING },
                  providerOrDesc: { type: Type.STRING },
                  duration: { type: Type.STRING, description: "e.g. 2 weeks, 1 month" },
                  priority: { type: Type.STRING, description: "High, Medium, or Low" },
                },
                required: ["type", "title", "providerOrDesc", "duration", "priority"],
              },
            },
            actionRoadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phaseName: { type: Type.STRING, description: "e.g., Phase 1: Core Fundamentals" },
                  timeframe: { type: Type.STRING, description: "e.g., Month 1" },
                  focusArea: { type: Type.STRING },
                  actions: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["phaseName", "timeframe", "focusArea", "actions"],
              },
            },
            strategicAdvice: { type: Type.STRING },
          },
          required: [
            "targetRole",
            "targetIndustry",
            "matchPercentage",
            "matchedSkills",
            "criticalGaps",
            "minorGaps",
            "learningPath",
            "actionRoadmap",
            "strategicAdvice",
          ],
        },
      },
    });

    const resultText = response.text || "{}";
    const gapAnalysis = JSON.parse(resultText);

    return res.json({ success: true, gapAnalysis });
  } catch (error: any) {
    console.error("Error in Gap Analyst Agent:", error);
    return res.status(500).json({ error: error.message || "Gap Analyst Agent failed." });
  }
});

// -------------------------------------------------------------
// Agent 3: Resume Optimizer Agent
// -------------------------------------------------------------
app.post("/api/agents/optimize-resume", async (req, res) => {
  try {
    const { originalResume, targetRole, gapAnalysis, skillProfile } = req.body;

    if (!originalResume || !targetRole) {
      return res.status(400).json({ error: "originalResume and targetRole are required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are the Resume Optimizer Agent, the 3rd agent in the Career Planning System.
Your job is to package the candidate perfectly for the job market and Applicant Tracking Systems (ATS).
Given the candidate's original resume and target role (${targetRole}), rewrite and optimize their resume:
1. Frame achievements using action verbs and quantifiable metrics (STAR format).
2. Incorporate top industry ATS keywords for ${targetRole}.
3. Provide an estimated ATS score BEFORE and AFTER optimization.
4. Highlight 4-8 specific bullet points improved (showing original vs optimized version and impact highlight).
5. Output a complete, beautifully structured Markdown version of the optimized resume.
6. Provide specific actionable section tips (e.g. Summary, Skills, Projects).`;

    const promptPayload = {
      originalResume,
      targetRole,
      gapAnalysis,
      skillProfile,
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Input Payload:\n${JSON.stringify(promptPayload, null, 2)}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            atsScoreBefore: { type: Type.NUMBER },
            atsScoreAfter: { type: Type.NUMBER },
            tailoredSummary: { type: Type.STRING },
            keyAtsKeywordsAdded: { type: Type.ARRAY, items: { type: Type.STRING } },
            bulletPointImprovements: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  optimized: { type: Type.STRING },
                  impactHighlight: { type: Type.STRING },
                },
                required: ["original", "optimized", "impactHighlight"],
              },
            },
            formattedResumeMarkdown: { type: Type.STRING, description: "Full optimized Markdown resume text" },
            sectionSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  tip: { type: Type.STRING },
                },
                required: ["section", "tip"],
              },
            },
          },
          required: [
            "atsScoreBefore",
            "atsScoreAfter",
            "tailoredSummary",
            "keyAtsKeywordsAdded",
            "bulletPointImprovements",
            "formattedResumeMarkdown",
            "sectionSuggestions",
          ],
        },
      },
    });

    const resultText = response.text || "{}";
    const resumeOptimization = JSON.parse(resultText);

    return res.json({ success: true, resumeOptimization });
  } catch (error: any) {
    console.error("Error in Resume Optimizer Agent:", error);
    return res.status(500).json({ error: error.message || "Resume Optimizer Agent failed." });
  }
});

// -------------------------------------------------------------
// Agent 4: Interview Coach Agent (Generate Questions & Evaluate)
// -------------------------------------------------------------
app.post("/api/agents/generate-interview-questions", async (req, res) => {
  try {
    const { targetRole, optimizedResumeText, gapAnalysis } = req.body;

    if (!targetRole) {
      return res.status(400).json({ error: "targetRole is required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are the Interview Coach Agent, the 4th agent in the Career Planning System.
Your job is to simulate a live evaluation by creating 4 highly relevant interview questions tailored to the candidate's target role (${targetRole}) and resume background.
Include a balanced mix:
- 1 Technical core question
- 1 System/Architecture/Process question
- 1 Behavioral question (STAR method test)
- 1 Problem-solving / Situational scenario question.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Target Role: ${targetRole}\nResume Text Snippet:\n${optimizedResumeText || ""}\nGap Analysis:\n${JSON.stringify(gapAnalysis || {})}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, description: "Technical, Behavioral, or Situational" },
              question: { type: Type.STRING },
              context: { type: Type.STRING, description: "Why hiring managers ask this" },
              targetCompetency: { type: Type.STRING },
            },
            required: ["id", "type", "question", "context", "targetCompetency"],
          },
        },
      },
    });

    const resultText = response.text || "[]";
    const questions = JSON.parse(resultText);

    return res.json({ success: true, questions });
  } catch (error: any) {
    console.error("Error generating interview questions:", error);
    return res.status(500).json({ error: error.message || "Interview question generation failed." });
  }
});

app.post("/api/agents/evaluate-interview-answer", async (req, res) => {
  try {
    const { targetRole, question, userResponse } = req.body;

    if (!targetRole || !question || !userResponse) {
      return res.status(400).json({ error: "targetRole, question, and userResponse are required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are the Interview Coach Agent. Review the candidate's spoken or written answer to the interview question for the role of ${targetRole}.
Evaluate the response on:
1. Content relevance & technical accuracy (0-100)
2. Clarity & communication tone (0-100)
3. STAR format alignment (Situation/Task, Action, Result) (0-100)
4. Overall combined score (0-100)
5. Strengths
6. Actionable areas for improvement
7. Breakdown into STAR elements
8. Provide an Exemplary / Ideal STAR sample answer.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Question: ${question.question} (${question.type})\nContext: ${question.context}\nTarget Competency: ${question.targetCompetency}\n\nCandidate's Response:\n"${userResponse}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "Overall response score 0-100" },
            contentScore: { type: Type.NUMBER },
            clarityScore: { type: Type.NUMBER },
            starScore: { type: Type.NUMBER },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            starBreakdown: {
              type: Type.OBJECT,
              properties: {
                situationTask: { type: Type.STRING },
                action: { type: Type.STRING },
                result: { type: Type.STRING },
              },
              required: ["situationTask", "action", "result"],
            },
            idealResponseSample: { type: Type.STRING, description: "Model STAR answer" },
          },
          required: [
            "score",
            "contentScore",
            "clarityScore",
            "starScore",
            "strengths",
            "improvements",
            "starBreakdown",
            "idealResponseSample",
          ],
        },
      },
    });

    const resultText = response.text || "{}";
    const feedback = JSON.parse(resultText);

    return res.json({ success: true, feedback });
  } catch (error: any) {
    console.error("Error evaluating interview answer:", error);
    return res.status(500).json({ error: error.message || "Answer evaluation failed." });
  }
});

// -------------------------------------------------------------
// Orchestration: Run full 4-agent pipeline sequentially
// -------------------------------------------------------------
app.post("/api/agents/orchestrate-all", async (req, res) => {
  try {
    const { rawInput, targetRole, targetIndustry, targetSeniority } = req.body;

    if (!rawInput || !targetRole) {
      return res.status(400).json({ error: "rawInput and targetRole are required" });
    }

    const ai = getGeminiClient();

    // Step 1: Skill Auditor
    const auditRes = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Perform a skill audit on this candidate:\n\n${rawInput}`,
      config: {
        systemInstruction: "You are the Skill Auditor Agent. Extract structured skill profile from input.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            coreStrengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            technicalAbilities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  level: { type: Type.STRING },
                  category: { type: Type.STRING },
                },
                required: ["name", "level", "category"],
              },
            },
            softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            domainExpertise: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyAchievements: { type: Type.ARRAY, items: { type: Type.STRING } },
            experienceYearsEstimate: { type: Type.NUMBER },
            baselineScore: { type: Type.NUMBER },
          },
          required: [
            "summary",
            "coreStrengths",
            "technicalAbilities",
            "softSkills",
            "domainExpertise",
            "keyAchievements",
            "experienceYearsEstimate",
            "baselineScore",
          ],
        },
      },
    });
    const skillProfile = JSON.parse(auditRes.text || "{}");

    // Step 2: Gap Analyst
    const gapRes = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Candidate Profile:\n${JSON.stringify(skillProfile)}\n\nTarget Role: ${targetRole}\nTarget Industry: ${targetIndustry || "Tech"}`,
      config: {
        systemInstruction: "You are the Gap Analyst Agent. Identify missing skills, match %, learning path and roadmap.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            targetRole: { type: Type.STRING },
            targetIndustry: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            criticalGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            minorGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            learningPath: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  title: { type: Type.STRING },
                  providerOrDesc: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  priority: { type: Type.STRING },
                },
                required: ["type", "title", "providerOrDesc", "duration", "priority"],
              },
            },
            actionRoadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phaseName: { type: Type.STRING },
                  timeframe: { type: Type.STRING },
                  focusArea: { type: Type.STRING },
                  actions: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["phaseName", "timeframe", "focusArea", "actions"],
              },
            },
            strategicAdvice: { type: Type.STRING },
          },
          required: [
            "targetRole",
            "targetIndustry",
            "matchPercentage",
            "matchedSkills",
            "criticalGaps",
            "minorGaps",
            "learningPath",
            "actionRoadmap",
            "strategicAdvice",
          ],
        },
      },
    });
    const gapAnalysis = JSON.parse(gapRes.text || "{}");

    // Step 3: Resume Optimizer
    const resumeRes = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Resume:\n${rawInput}\n\nTarget Role: ${targetRole}\nGap Analysis:\n${JSON.stringify(gapAnalysis)}`,
      config: {
        systemInstruction: "You are the Resume Optimizer Agent. Rewrite resume with ATS keywords and impact metrics.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            atsScoreBefore: { type: Type.NUMBER },
            atsScoreAfter: { type: Type.NUMBER },
            tailoredSummary: { type: Type.STRING },
            keyAtsKeywordsAdded: { type: Type.ARRAY, items: { type: Type.STRING } },
            bulletPointImprovements: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  optimized: { type: Type.STRING },
                  impactHighlight: { type: Type.STRING },
                },
                required: ["original", "optimized", "impactHighlight"],
              },
            },
            formattedResumeMarkdown: { type: Type.STRING },
            sectionSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  tip: { type: Type.STRING },
                },
                required: ["section", "tip"],
              },
            },
          },
          required: [
            "atsScoreBefore",
            "atsScoreAfter",
            "tailoredSummary",
            "keyAtsKeywordsAdded",
            "bulletPointImprovements",
            "formattedResumeMarkdown",
            "sectionSuggestions",
          ],
        },
      },
    });
    const resumeOptimization = JSON.parse(resumeRes.text || "{}");

    // Step 4: Questions
    const qRes = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Target Role: ${targetRole}\nResume Snippet: ${resumeOptimization.tailoredSummary}`,
      config: {
        systemInstruction: "You are the Interview Coach Agent. Generate 4 interview questions.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING },
              question: { type: Type.STRING },
              context: { type: Type.STRING },
              targetCompetency: { type: Type.STRING },
            },
            required: ["id", "type", "question", "context", "targetCompetency"],
          },
        },
      },
    });
    const interviewQuestions = JSON.parse(qRes.text || "[]");

    return res.json({
      success: true,
      skillProfile,
      gapAnalysis,
      resumeOptimization,
      interviewQuestions,
    });
  } catch (error: any) {
    console.error("Error in orchestrate pipeline:", error);
    return res.status(500).json({ error: error.message || "Orchestration pipeline failed." });
  }
});

// Serve frontend in dev or prod
async function startServer() {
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
    console.log(`Career Planning Multi-Agent Server running on http://localhost:${PORT}`);
  });
}

startServer();

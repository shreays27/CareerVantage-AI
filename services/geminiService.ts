
import { GoogleGenAI, Type } from "@google/genai";
import { JobRole, AnalysisResult, MarketTrendsData } from "../types";
import { JOB_SKILLS_MAP } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function analyzeResumeWithAI(
  resumeText: string,
  role: JobRole
): Promise<AnalysisResult> {
  const targetSkills = JOB_SKILLS_MAP[role];
  
  const prompt = `
    Role: Senior ATS Optimization Specialist & Career Architect
    Task: Deterministic Resume Analysis for the role of ${role}.
    
    Target Skills: ${targetSkills.join(", ")}
    
    SCORING PROTOCOL (Strict Adherence Required):
    
    1. score (ATS Matrix Score - 100 points max):
       - Keyword Match (matchedSkills.length / ${targetSkills.length} * 40 pts)
       - Professional Formatting (Standard layout, headers, parsability: 30 pts)
       - Role Context (Industry specific keywords/jargon: 30 pts)
       *Important*: Be consistent. If text is identical, score must be identical.
    
    2. eligibilityScore (Role Eligibility - 100 points max):
       - Primary Skill Density (presence of core role skills: 50 pts)
       - Experience Alignment (evidence of relevant projects/tenure: 50 pts)
       *Note*: Eligibility focuses on "Can they do the job?" while ATS focuses on "Can the robot read it?".
    
    Resume Text:
    """
    ${resumeText}
    """
    
    Provide a comprehensive career intelligence dossier in JSON including:
    1. score: Calculated ATS score (Integer).
    2. eligibilityScore: Calculated Role Eligibility score (Integer).
    3. strengths: Professional strengths found.
    4. missingSkills: Required skills that are absent.
    5. matchedSkills: Found skills matching requirements.
    6. improvements: Actionable resume optimization tips.
    7. aiFeedback: Professional summary of the candidate's fit.
    8. atsMetrics: An array of 4 objects representing ATS technical checks.
    9. intelligence: Market and growth data.
    
    Return a strictly valid JSON analysis.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0, 
        topP: 1,
        topK: 1,
        seed: 42, 
        thinkingConfig: { thinkingBudget: 0 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            eligibilityScore: { type: Type.NUMBER },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            aiFeedback: { type: Type.STRING },
            atsMetrics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  status: { type: Type.STRING },
                  details: { type: Type.STRING }
                },
                required: ["category", "score", "status", "details"]
              }
            },
            intelligence: {
              type: Type.OBJECT,
              properties: {
                expectedSalaryIndia: { type: Type.STRING },
                expectedSalaryAbroad: { type: Type.STRING },
                marketDemandIndia: { type: Type.STRING },
                marketDemandAbroad: { type: Type.STRING },
                interviewQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                roadmap12Month: { 
                  type: Type.ARRAY, 
                  items: { 
                    type: Type.OBJECT,
                    properties: {
                      phase: { type: Type.STRING },
                      youtubeLink: { type: Type.STRING },
                      linkTitle: { type: Type.STRING }
                    },
                    required: ["phase", "youtubeLink", "linkTitle"]
                  } 
                }
              },
              required: ["expectedSalaryIndia", "expectedSalaryAbroad", "marketDemandIndia", "marketDemandAbroad", "interviewQuestions", "roadmap12Month"]
            }
          },
          required: ["score", "eligibilityScore", "strengths", "missingSkills", "matchedSkills", "improvements", "aiFeedback", "atsMetrics", "intelligence"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as AnalysisResult;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return {
      score: 0,
      eligibilityScore: 0,
      strengths: ["Parsing Error"],
      missingSkills: [],
      matchedSkills: [],
      improvements: ["Please retry with a clear PDF"],
      aiFeedback: "Technical failure.",
      atsMetrics: [],
      intelligence: {
        expectedSalaryIndia: "N/A",
        expectedSalaryAbroad: "N/A",
        marketDemandIndia: "N/A",
        marketDemandAbroad: "N/A",
        interviewQuestions: [],
        roadmap12Month: []
      }
    };
  }
}

export async function fetchMarketTrends(role: JobRole): Promise<MarketTrendsData> {
  const prompt = `Analyze 2024-2025 market trends for: ${role}. 
  Return JSON with overview, saturation (level, description, index 0-100), prioritySkills (name, impact), and hotspots (3 cities).`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        temperature: 0,
        topP: 1,
        topK: 1,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            saturation: {
              type: Type.OBJECT,
              properties: {
                level: { type: Type.STRING },
                description: { type: Type.STRING },
                index: { type: Type.NUMBER }
              },
              required: ["level", "description", "index"]
            },
            prioritySkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  impact: { type: Type.STRING }
                },
                required: ["name", "impact"]
              }
            },
            hotspots: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["overview", "saturation", "prioritySkills", "hotspots"]
        }
      }
    });
    
    return JSON.parse(response.text || "{}") as MarketTrendsData;
  } catch (err) {
    console.error("Market fetch failed:", err);
    return {
      overview: "Standard market data.",
      saturation: { level: "Stable", description: "Standard levels.", index: 50 },
      prioritySkills: [{ name: "AI Tools", impact: "High" }],
      hotspots: ["Global", "Remote", "Tech Hubs"]
    };
  }
}

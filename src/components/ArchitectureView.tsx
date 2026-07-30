import React, { useState } from 'react';
import { Code, Copy, Check, Cpu, ArrowRight, Layers, Terminal, Sparkles, BookOpen } from 'lucide-react';

export const ArchitectureView: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const codeSnippets = [
    {
      title: '1. Multi-Agent System Orchestration Algorithm (TypeScript)',
      language: 'typescript',
      code: `// Multi-Agent Pipeline Algorithm
// Memory State is passed sequentially through 4 autonomous specialized Gemini 3.6 Flash agents.

interface PipelineState {
  rawInput: string;
  skillProfile?: SkillProfile;
  gapAnalysis?: GapAnalysis;
  resumeOptimization?: ResumeOptimization;
  interviewQuestions?: InterviewQuestion[];
}

export async function runCareerMultiAgentSystem(
  rawInput: string,
  targetRole: string,
  targetIndustry: string
) {
  // Step 1: Skill Auditor Agent
  // Extracts core strengths, technical abilities, soft skills, and baseline score.
  const skillProfile = await callAgent('/api/agents/audit-skills', {
    rawInput,
    inputType: 'resume'
  });

  // Step 2: Gap Analyst Agent
  // Compares SkillProfile vs Target Role requirements, calculates match % & learning roadmap.
  const gapAnalysis = await callAgent('/api/agents/analyze-gap', {
    targetRole,
    targetIndustry,
    skillProfile
  });

  // Step 3: Resume Optimizer Agent
  // Tailors resume with STAR bullet metrics, ATS keyword injection, and Markdown export.
  const resumeOptimization = await callAgent('/api/agents/optimize-resume', {
    originalResume: rawInput,
    targetRole,
    gapAnalysis,
    skillProfile
  });

  // Step 4: Interview Coach Agent
  // Generates 4 role-specific questions and provides real-time STAR evaluation & feedback.
  const interviewQuestions = await callAgent('/api/agents/generate-interview-questions', {
    targetRole,
    optimizedResumeText: resumeOptimization.tailoredSummary,
    gapAnalysis
  });

  return {
    skillProfile,
    gapAnalysis,
    resumeOptimization,
    interviewQuestions
  };
}`,
    },
    {
      title: '2. Skill Auditor Agent System Prompt & Schema',
      language: 'typescript',
      code: `// System Instruction:
const auditorInstruction = \`You are the Skill Auditor Agent, the 1st agent in a 4-agent Career Planning System.
Inspect candidate resume/experience text. Extract core strengths, technical abilities, soft skills,
domain expertise, key achievements, and estimate baseline score (0-100).\`;

// Gemini 3.6 Flash JSON Schema:
const auditorSchema = {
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
          level: { type: Type.STRING }, // Beginner, Intermediate, Advanced, Expert
          category: { type: Type.STRING }
        }
      }
    },
    softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
    domainExpertise: { type: Type.ARRAY, items: { type: Type.STRING } },
    keyAchievements: { type: Type.ARRAY, items: { type: Type.STRING } },
    experienceYearsEstimate: { type: Type.NUMBER },
    baselineScore: { type: Type.NUMBER }
  }
};`,
    },
    {
      title: '3. Gap Analyst Agent System Prompt & Schema',
      language: 'typescript',
      code: `// System Instruction:
const gapAnalystInstruction = \`You are the Gap Analyst Agent, the 2nd agent in the Career Planning System.
Compare candidate's Skill Profile against real-world job requirements for Target Role (\${targetRole}).
Identify missing skills, match %, structured course/project learning path, and 30-60-90 day action roadmap.\`;

// Gemini 3.6 Flash JSON Schema:
const gapSchema = {
  type: Type.OBJECT,
  properties: {
    targetRole: { type: Type.STRING },
    matchPercentage: { type: Type.NUMBER },
    matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
    criticalGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
    minorGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
    learningPath: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING }, // Course, Project, Certification
          title: { type: Type.STRING },
          providerOrDesc: { type: Type.STRING },
          duration: { type: Type.STRING },
          priority: { type: Type.STRING } // High, Medium, Low
        }
      }
    },
    actionRoadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phaseName: { type: Type.STRING },
          timeframe: { type: Type.STRING },
          focusArea: { type: Type.STRING },
          actions: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    },
    strategicAdvice: { type: Type.STRING }
  }
};`,
    },
    {
      title: '4. Resume Optimizer Agent System Prompt & Schema',
      language: 'typescript',
      code: `// System Instruction:
const optimizerInstruction = \`You are the Resume Optimizer Agent.
Given candidate original resume and target role, rewrite resume:
1. Frame achievements using action verbs & quantifiable STAR metrics.
2. Incorporate top industry ATS keywords.
3. Provide estimated ATS score BEFORE & AFTER optimization.
4. Output complete, formatted Markdown resume.\`;

// Gemini 3.6 Flash JSON Schema:
const optimizerSchema = {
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
          impactHighlight: { type: Type.STRING }
        }
      }
    },
    formattedResumeMarkdown: { type: Type.STRING },
    sectionSuggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          section: { type: Type.STRING },
          tip: { type: Type.STRING }
        }
      }
    }
  }
};`,
    },
    {
      title: '5. Interview Coach Agent Evaluation Prompt & Schema',
      language: 'typescript',
      code: `// System Instruction:
const coachInstruction = \`You are the Interview Coach Agent. Review candidate answer to question for \${targetRole}.
Evaluate: Content relevance (0-100), Clarity tone (0-100), STAR format alignment (0-100).
Provide strengths, improvements, STAR breakdown, and ideal sample response.\`;

// Gemini 3.6 Flash JSON Schema:
const coachSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER },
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
        result: { type: Type.STRING }
      }
    },
    idealResponseSample: { type: Type.STRING }
  }
};`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Multi-Agent System Architecture & Algorithm</h2>
            <p className="text-xs text-slate-400">
              Complete specification of the 4 autonomous agents, memory state transfer, and Gemini 3.6 Flash JSON schemas.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Pipeline Flow */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          <span>Sequential Agent State Graph</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
          {/* Agent 1 */}
          <div className="p-3.5 bg-slate-950 border border-indigo-500/30 rounded-xl space-y-2">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-indigo-500/20 text-indigo-300 rounded uppercase">
              Agent 1
            </span>
            <h4 className="text-xs font-bold text-white">Skill Auditor</h4>
            <p className="text-[11px] text-slate-400">
              Input: Raw Resume / LinkedIn<br />
              Output: Structured Skill Profile & Baseline Score
            </p>
          </div>

          {/* Agent 2 */}
          <div className="p-3.5 bg-slate-950 border border-purple-500/30 rounded-xl space-y-2">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-purple-500/20 text-purple-300 rounded uppercase">
              Agent 2
            </span>
            <h4 className="text-xs font-bold text-white">Gap Analyst</h4>
            <p className="text-[11px] text-slate-400">
              Input: Skill Profile + Target Role<br />
              Output: Match %, Missing Skills & Roadmap
            </p>
          </div>

          {/* Agent 3 */}
          <div className="p-3.5 bg-slate-950 border border-emerald-500/30 rounded-xl space-y-2">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded uppercase">
              Agent 3
            </span>
            <h4 className="text-xs font-bold text-white">Resume Optimizer</h4>
            <p className="text-[11px] text-slate-400">
              Input: Resume + Target Role + Gap Analysis<br />
              Output: ATS Optimized Resume & Metrics
            </p>
          </div>

          {/* Agent 4 */}
          <div className="p-3.5 bg-slate-950 border border-cyan-500/30 rounded-xl space-y-2">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-cyan-500/20 text-cyan-300 rounded uppercase">
              Agent 4
            </span>
            <h4 className="text-xs font-bold text-white">Interview Coach</h4>
            <p className="text-[11px] text-slate-400">
              Input: Tailored Resume + Role<br />
              Output: Live Questions, Voice Input & STAR Feedback
            </p>
          </div>
        </div>
      </div>

      {/* Code Blocks */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Implementation Code & Prompts</span>
        </h3>

        {codeSnippets.map((snippet, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{snippet.title}</span>
              <button
                onClick={() => handleCopy(snippet.code, idx)}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] rounded flex items-center space-x-1 cursor-pointer"
              >
                {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedIndex === idx ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed bg-slate-950/80">
              <code>{snippet.code}</code>
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

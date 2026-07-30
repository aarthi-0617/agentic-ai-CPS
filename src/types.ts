export interface TechnicalSkill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
}

export interface SkillProfile {
  summary: string;
  coreStrengths: string[];
  technicalAbilities: TechnicalSkill[];
  softSkills: string[];
  domainExpertise: string[];
  keyAchievements: string[];
  experienceYearsEstimate: number;
  baselineScore: number; // 0-100
}

export interface SkillAuditorInput {
  rawInput: string;
  inputType?: 'resume' | 'linkedin' | 'experience';
}

export interface LearningResource {
  type: 'Course' | 'Project' | 'Certification' | 'Book' | 'Skill';
  title: string;
  providerOrDesc: string;
  duration: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface RoadmapPhase {
  phaseName: string; // e.g. "Month 1: Fundamentals"
  timeframe: string;
  focusArea: string;
  actions: string[];
}

export interface GapAnalysis {
  targetRole: string;
  targetIndustry: string;
  matchPercentage: number;
  matchedSkills: string[];
  criticalGaps: string[];
  minorGaps: string[];
  learningPath: LearningResource[];
  actionRoadmap: RoadmapPhase[];
  strategicAdvice: string;
}

export interface GapAnalystInput {
  targetRole: string;
  targetIndustry: string;
  targetSeniority?: string;
  skillProfile: SkillProfile;
}

export interface ResumeBulletPoint {
  original?: string;
  optimized: string;
  impactHighlight: string;
}

export interface SectionSuggestion {
  section: string;
  tip: string;
}

export interface ResumeOptimization {
  atsScoreBefore: number;
  atsScoreAfter: number;
  tailoredSummary: string;
  keyAtsKeywordsAdded: string[];
  bulletPointImprovements: ResumeBulletPoint[];
  formattedResumeMarkdown: string;
  sectionSuggestions: SectionSuggestion[];
}

export interface ResumeOptimizerInput {
  originalResume: string;
  targetRole: string;
  gapAnalysis?: GapAnalysis;
  skillProfile?: SkillProfile;
}

export interface InterviewQuestion {
  id: string;
  type: 'Technical' | 'Behavioral' | 'Situational';
  question: string;
  context: string;
  targetCompetency: string;
}

export interface AnswerFeedback {
  score: number; // 0-100
  contentScore: number;
  clarityScore: number;
  starScore: number;
  strengths: string[];
  improvements: string[];
  starBreakdown: {
    situationTask: string;
    action: string;
    result: string;
  };
  idealResponseSample: string;
}

export interface InterviewCoachInput {
  targetRole: string;
  optimizedResumeText: string;
  gapAnalysis?: GapAnalysis;
}

export interface SystemState {
  rawInputText: string;
  skillProfile: SkillProfile | null;
  targetRole: string;
  targetIndustry: string;
  targetSeniority: string;
  gapAnalysis: GapAnalysis | null;
  resumeOptimization: ResumeOptimization | null;
  interviewQuestions: InterviewQuestion[];
  currentQuestionIndex: number;
  interviewAnswers: Record<string, { userResponse: string; feedback: AnswerFeedback }>;
  interviewFinished: boolean;
  activeAgentTab: 'auditor' | 'gap' | 'resume' | 'interview' | 'architecture';
  isAuditing: boolean;
  isAnalyzingGap: boolean;
  isOptimizingResume: boolean;
  isGeneratingInterview: boolean;
  isEvaluatingAnswer: boolean;
  errorMessage: string | null;
}

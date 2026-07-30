/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { AgentNavigation } from './components/AgentNavigation';
import { Agent1SkillAuditor } from './components/Agent1SkillAuditor';
import { Agent2GapAnalyst } from './components/Agent2GapAnalyst';
import { Agent3ResumeOptimizer } from './components/Agent3ResumeOptimizer';
import { Agent4InterviewCoach } from './components/Agent4InterviewCoach';
import { ArchitectureView } from './components/ArchitectureView';
import { SystemState, InterviewQuestion, AnswerFeedback } from './types';
import { SAMPLE_PROFILES, SampleProfile } from './data/sampleProfiles';
import { AlertCircle, X } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<SystemState>({
    rawInputText: SAMPLE_PROFILES[0].rawText,
    skillProfile: null,
    targetRole: SAMPLE_PROFILES[0].targetRole,
    targetIndustry: SAMPLE_PROFILES[0].targetIndustry,
    targetSeniority: SAMPLE_PROFILES[0].targetSeniority,
    gapAnalysis: null,
    resumeOptimization: null,
    interviewQuestions: [],
    currentQuestionIndex: 0,
    interviewAnswers: {},
    interviewFinished: false,
    activeAgentTab: 'auditor',
    isAuditing: false,
    isAnalyzingGap: false,
    isOptimizingResume: false,
    isGeneratingInterview: false,
    isEvaluatingAnswer: false,
    errorMessage: null,
  });

  const [isOrchestrating, setIsOrchestrating] = useState(false);

  // Helper to clear error
  const clearError = () => setState((prev) => ({ ...prev, errorMessage: null }));

  // Preset Profile Selector
  const handleSelectSample = (sample: SampleProfile) => {
    setState((prev) => ({
      ...prev,
      rawInputText: sample.rawText,
      targetRole: sample.targetRole,
      targetIndustry: sample.targetIndustry,
      targetSeniority: sample.targetSeniority,
      skillProfile: null,
      gapAnalysis: null,
      resumeOptimization: null,
      interviewQuestions: [],
      currentQuestionIndex: 0,
      interviewAnswers: {},
      errorMessage: null,
    }));
  };

  // Reset entire state
  const handleReset = () => {
    setState({
      rawInputText: '',
      skillProfile: null,
      targetRole: '',
      targetIndustry: '',
      targetSeniority: 'Mid-Senior',
      gapAnalysis: null,
      resumeOptimization: null,
      interviewQuestions: [],
      currentQuestionIndex: 0,
      interviewAnswers: {},
      interviewFinished: false,
      activeAgentTab: 'auditor',
      isAuditing: false,
      isAnalyzingGap: false,
      isOptimizingResume: false,
      isGeneratingInterview: false,
      isEvaluatingAnswer: false,
      errorMessage: null,
    });
  };

  // -------------------------------------------------------------
  // Agent #1: Skill Auditor
  // -------------------------------------------------------------
  const handleAuditSkills = async () => {
    if (!state.rawInputText.trim()) return;
    setState((prev) => ({ ...prev, isAuditing: true, errorMessage: null }));

    try {
      const res = await fetch('/api/agents/audit-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawInput: state.rawInputText }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Skill Auditor Agent failed.');
      }

      setState((prev) => ({
        ...prev,
        skillProfile: data.skillProfile,
        isAuditing: false,
      }));
    } catch (err: any) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        isAuditing: false,
        errorMessage: err.message || 'Error running Skill Auditor Agent',
      }));
    }
  };

  // -------------------------------------------------------------
  // Agent #2: Gap Analyst
  // -------------------------------------------------------------
  const handleAnalyzeGap = async () => {
    if (!state.skillProfile || !state.targetRole.trim()) return;
    setState((prev) => ({ ...prev, isAnalyzingGap: true, errorMessage: null }));

    try {
      const res = await fetch('/api/agents/analyze-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: state.targetRole,
          targetIndustry: state.targetIndustry,
          targetSeniority: state.targetSeniority,
          skillProfile: state.skillProfile,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gap Analyst Agent failed.');
      }

      setState((prev) => ({
        ...prev,
        gapAnalysis: data.gapAnalysis,
        isAnalyzingGap: false,
      }));
    } catch (err: any) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        isAnalyzingGap: false,
        errorMessage: err.message || 'Error running Gap Analyst Agent',
      }));
    }
  };

  // -------------------------------------------------------------
  // Agent #3: Resume Optimizer
  // -------------------------------------------------------------
  const handleOptimizeResume = async () => {
    if (!state.rawInputText.trim() || !state.targetRole.trim()) return;
    setState((prev) => ({ ...prev, isOptimizingResume: true, errorMessage: null }));

    try {
      const res = await fetch('/api/agents/optimize-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalResume: state.rawInputText,
          targetRole: state.targetRole,
          gapAnalysis: state.gapAnalysis,
          skillProfile: state.skillProfile,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Resume Optimizer Agent failed.');
      }

      setState((prev) => ({
        ...prev,
        resumeOptimization: data.resumeOptimization,
        isOptimizingResume: false,
      }));
    } catch (err: any) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        isOptimizingResume: false,
        errorMessage: err.message || 'Error running Resume Optimizer Agent',
      }));
    }
  };

  // -------------------------------------------------------------
  // Agent #4: Interview Coach
  // -------------------------------------------------------------
  const handleGenerateQuestions = async () => {
    if (!state.targetRole.trim()) return;
    setState((prev) => ({ ...prev, isGeneratingInterview: true, errorMessage: null }));

    try {
      const res = await fetch('/api/agents/generate-interview-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: state.targetRole,
          optimizedResumeText: state.resumeOptimization?.formattedResumeMarkdown || state.rawInputText,
          gapAnalysis: state.gapAnalysis,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Interview question generation failed.');
      }

      setState((prev) => ({
        ...prev,
        interviewQuestions: data.questions,
        currentQuestionIndex: 0,
        interviewAnswers: {},
        isGeneratingInterview: false,
      }));
    } catch (err: any) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        isGeneratingInterview: false,
        errorMessage: err.message || 'Error generating interview questions',
      }));
    }
  };

  const handleEvaluateAnswer = async (question: InterviewQuestion, answerText: string) => {
    if (!answerText.trim()) return;
    setState((prev) => ({ ...prev, isEvaluatingAnswer: true, errorMessage: null }));

    try {
      const res = await fetch('/api/agents/evaluate-interview-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: state.targetRole,
          question,
          userResponse: answerText,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Answer evaluation failed.');
      }

      setState((prev) => ({
        ...prev,
        isEvaluatingAnswer: false,
        interviewAnswers: {
          ...prev.interviewAnswers,
          [question.id]: {
            userResponse: answerText,
            feedback: data.feedback as AnswerFeedback,
          },
        },
      }));
    } catch (err: any) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        isEvaluatingAnswer: false,
        errorMessage: err.message || 'Error evaluating interview answer',
      }));
    }
  };

  // -------------------------------------------------------------
  // Full Auto Pipeline (Orchestrates All 4 Agents sequentially)
  // -------------------------------------------------------------
  const handleRunFullPipeline = async () => {
    if (!state.rawInputText.trim()) return;
    setIsOrchestrating(true);
    setState((prev) => ({ ...prev, errorMessage: null }));

    try {
      const res = await fetch('/api/agents/orchestrate-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawInput: state.rawInputText,
          targetRole: state.targetRole || 'Software Engineer',
          targetIndustry: state.targetIndustry || 'Technology',
          targetSeniority: state.targetSeniority || 'Mid-Senior',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Full pipeline orchestration failed.');
      }

      setState((prev) => ({
        ...prev,
        skillProfile: data.skillProfile,
        gapAnalysis: data.gapAnalysis,
        resumeOptimization: data.resumeOptimization,
        interviewQuestions: data.interviewQuestions,
        currentQuestionIndex: 0,
        activeAgentTab: 'auditor',
      }));
    } catch (err: any) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        errorMessage: err.message || 'Error executing multi-agent pipeline',
      }));
    } finally {
      setIsOrchestrating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        onSelectSample={handleSelectSample}
        onRunFullPipeline={handleRunFullPipeline}
        onOpenArchitecture={() => setState((prev) => ({ ...prev, activeAgentTab: 'architecture' }))}
        onReset={handleReset}
        isOrchestrating={isOrchestrating}
      />

      {/* Agent Step Navigation */}
      <AgentNavigation
        activeTab={state.activeAgentTab}
        setActiveTab={(tab) => setState((prev) => ({ ...prev, activeAgentTab: tab }))}
        state={state}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Global Error Banner */}
        {state.errorMessage && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-start justify-between text-rose-300 text-xs">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold block">Agent Pipeline Error:</strong>
                <span>{state.errorMessage}</span>
              </div>
            </div>
            <button onClick={clearError} className="text-rose-400 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Tab 1: Skill Auditor Agent */}
        {state.activeAgentTab === 'auditor' && (
          <Agent1SkillAuditor
            state={state}
            onChangeInputText={(text) => setState((prev) => ({ ...prev, rawInputText: text }))}
            onAuditSkills={handleAuditSkills}
            onProceedToGap={() => setState((prev) => ({ ...prev, activeAgentTab: 'gap' }))}
            onSelectSample={handleSelectSample}
          />
        )}

        {/* Tab 2: Gap Analyst Agent */}
        {state.activeAgentTab === 'gap' && (
          <Agent2GapAnalyst
            state={state}
            onChangeTargetRole={(role) => setState((prev) => ({ ...prev, targetRole: role }))}
            onChangeTargetIndustry={(ind) => setState((prev) => ({ ...prev, targetIndustry: ind }))}
            onChangeTargetSeniority={(sen) => setState((prev) => ({ ...prev, targetSeniority: sen }))}
            onAnalyzeGap={handleAnalyzeGap}
            onProceedToResume={() => setState((prev) => ({ ...prev, activeAgentTab: 'resume' }))}
          />
        )}

        {/* Tab 3: Resume Optimizer Agent */}
        {state.activeAgentTab === 'resume' && (
          <Agent3ResumeOptimizer
            state={state}
            onOptimizeResume={handleOptimizeResume}
            onProceedToInterview={() => setState((prev) => ({ ...prev, activeAgentTab: 'interview' }))}
          />
        )}

        {/* Tab 4: Interview Coach Agent */}
        {state.activeAgentTab === 'interview' && (
          <Agent4InterviewCoach
            state={state}
            onGenerateQuestions={handleGenerateQuestions}
            onEvaluateAnswer={handleEvaluateAnswer}
            onSelectQuestionIndex={(idx) => setState((prev) => ({ ...prev, currentQuestionIndex: idx }))}
          />
        )}

        {/* Architecture & Code Tab */}
        {state.activeAgentTab === 'architecture' && <ArchitectureView />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>AI Multi-Agent Career System • Powered by Google Gemini 3.6</span>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setState((prev) => ({ ...prev, activeAgentTab: 'architecture' }))}
              className="hover:text-indigo-400 transition-colors cursor-pointer"
            >
              View System Architecture & Prompts
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

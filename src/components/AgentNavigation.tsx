import React from 'react';
import { Search, Map, FileCheck, Mic, CheckCircle2, ArrowRight, Code } from 'lucide-react';
import { SystemState } from '../types';

interface AgentNavigationProps {
  activeTab: SystemState['activeAgentTab'];
  setActiveTab: (tab: SystemState['activeAgentTab']) => void;
  state: SystemState;
}

export const AgentNavigation: React.FC<AgentNavigationProps> = ({
  activeTab,
  setActiveTab,
  state,
}) => {
  const isAudited = !!state.skillProfile;
  const isGapAnalyzed = !!state.gapAnalysis;
  const isResumeOptimized = !!state.resumeOptimization;
  const isInterviewReady = state.interviewQuestions.length > 0;

  const agents = [
    {
      id: 'auditor' as const,
      num: '1',
      name: 'Skill Auditor',
      role: 'Starting Point Assessment',
      icon: Search,
      isComplete: isAudited,
      isLoading: state.isAuditing,
      badgeText: isAudited ? 'Profile Built' : 'Step 1',
    },
    {
      id: 'gap' as const,
      num: '2',
      name: 'Gap Analyst',
      role: 'Learning Path & Roadmap',
      icon: Map,
      isComplete: isGapAnalyzed,
      isLoading: state.isAnalyzingGap,
      badgeText: isGapAnalyzed ? `${state.gapAnalysis?.matchPercentage}% Match` : 'Step 2',
    },
    {
      id: 'resume' as const,
      num: '3',
      name: 'Resume Optimizer',
      role: 'ATS Tailoring & Formatting',
      icon: FileCheck,
      isComplete: isResumeOptimized,
      isLoading: state.isOptimizingResume,
      badgeText: isResumeOptimized ? `ATS Score ${state.resumeOptimization?.atsScoreAfter}%` : 'Step 3',
    },
    {
      id: 'interview' as const,
      num: '4',
      name: 'Interview Coach',
      role: 'Mock Interview & Voice Feedback',
      icon: Mic,
      isComplete: isInterviewReady && Object.keys(state.interviewAnswers).length > 0,
      isLoading: state.isGeneratingInterview || state.isEvaluatingAnswer,
      badgeText: isInterviewReady ? `${Object.keys(state.interviewAnswers).length}/4 Questions` : 'Step 4',
    },
  ];

  return (
    <div className="bg-slate-900/90 backdrop-blur border-b border-slate-800 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {agents.map((agent, index) => {
            const Icon = agent.icon;
            const isActive = activeTab === agent.id;

            return (
              <button
                key={agent.id}
                onClick={() => setActiveTab(agent.id)}
                id={`nav-tab-${agent.id}`}
                className={`flex flex-col p-2.5 rounded-xl text-left transition-all relative border cursor-pointer ${
                  isActive
                    ? 'bg-slate-800 border-indigo-500/50 shadow-md ring-1 ring-indigo-500/30'
                    : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : agent.isComplete
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {agent.isComplete ? <CheckCircle2 className="w-3.5 h-3.5" /> : agent.num}
                    </span>
                    <span className="text-xs font-semibold text-slate-200 truncate">{agent.name}</span>
                  </div>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                </div>

                <p className="text-[10px] text-slate-400 truncate mb-1">{agent.role}</p>

                <div className="flex items-center justify-between mt-auto pt-1 border-t border-slate-800/60">
                  <span
                    className={`text-[9px] font-medium px-1.5 py-0.5 rounded ${
                      agent.isComplete
                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        : agent.isLoading
                        ? 'bg-amber-500/10 text-amber-300 animate-pulse'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {agent.isLoading ? 'Processing...' : agent.badgeText}
                  </span>
                  {index < 3 && <ArrowRight className="w-2.5 h-2.5 text-slate-600 hidden md:block" />}
                </div>
              </button>
            );
          })}

          {/* Architecture Tab */}
          <button
            onClick={() => setActiveTab('architecture')}
            id="nav-tab-architecture"
            className={`flex flex-col p-2.5 rounded-xl text-left transition-all border cursor-pointer col-span-2 md:col-span-1 ${
              activeTab === 'architecture'
                ? 'bg-slate-800 border-purple-500/50 ring-1 ring-purple-500/30'
                : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-1.5">
                <Code className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-semibold text-slate-200">Architecture</span>
              </div>
              <span className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Code & Logic
              </span>
            </div>
            <p className="text-[10px] text-slate-400 truncate">System Algorithm & Flow</p>
            <div className="mt-auto pt-1 border-t border-slate-800/60 text-[9px] text-purple-300">
              Interactive Guide
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

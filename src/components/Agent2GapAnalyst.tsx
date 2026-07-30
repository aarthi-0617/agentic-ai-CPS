import React from 'react';
import { Map, Sparkles, CheckCircle2, AlertTriangle, BookOpen, Target, Calendar, ArrowRight, Lightbulb } from 'lucide-react';
import { SystemState } from '../types';

interface Agent2GapAnalystProps {
  state: SystemState;
  onChangeTargetRole: (role: string) => void;
  onChangeTargetIndustry: (industry: string) => void;
  onChangeTargetSeniority: (seniority: string) => void;
  onAnalyzeGap: () => void;
  onProceedToResume: () => void;
}

export const Agent2GapAnalyst: React.FC<Agent2GapAnalystProps> = ({
  state,
  onChangeTargetRole,
  onChangeTargetIndustry,
  onChangeTargetSeniority,
  onAnalyzeGap,
  onProceedToResume,
}) => {
  const gap = state.gapAnalysis;

  return (
    <div className="space-y-6">
      {/* Agent Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-500/20 text-purple-300 rounded uppercase tracking-wider">
                  Agent #2
                </span>
                <h2 className="text-xl font-bold text-white">The Gap Analyst Agent</h2>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                <strong>Job:</strong> Compares your audited skill profile against real-world job requirements for your dream role, highlighting critical skill gaps and mapping out a structured learning path.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onAnalyzeGap}
              disabled={state.isAnalyzingGap || !state.skillProfile || !state.targetRole.trim()}
              id="run-gap-analyst-btn"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-purple-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${state.isAnalyzingGap ? 'animate-spin' : ''}`} />
              <span>{state.isAnalyzingGap ? 'Analyzing Gap...' : 'Run Gap Analyst'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Target Parameters & Input Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Target className="w-4 h-4 text-purple-400" />
              <span>Target Role & Industry</span>
            </h3>

            <div>
              <label htmlFor="target-role-input" className="block text-xs font-medium text-slate-300 mb-1">Target Dream Role *</label>
              <input
                id="target-role-input"
                type="text"
                value={state.targetRole}
                onChange={(e) => onChangeTargetRole(e.target.value)}
                placeholder="e.g. Fullstack AI Engineer, Product Manager..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label htmlFor="target-industry-input" className="block text-xs font-medium text-slate-300 mb-1">Target Industry</label>
              <input
                id="target-industry-input"
                type="text"
                value={state.targetIndustry}
                onChange={(e) => onChangeTargetIndustry(e.target.value)}
                placeholder="e.g. AI & Tech Startups, FinTech..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label htmlFor="target-seniority-select" className="block text-xs font-medium text-slate-300 mb-1">Target Seniority Level</label>
              <select
                id="target-seniority-select"
                value={state.targetSeniority}
                onChange={(e) => onChangeTargetSeniority(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
              >
                <option value="Junior">Junior (0-2 years)</option>
                <option value="Mid-Level">Mid-Level (2-5 years)</option>
                <option value="Senior">Senior (5-8 years)</option>
                <option value="Staff/Lead">Staff / Lead / Principal</option>
              </select>
            </div>

            {!state.skillProfile && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-300">
                ⚠️ Run <strong>Agent #1 (Skill Auditor)</strong> first so the Gap Analyst knows your starting point.
              </div>
            )}

            <button
              onClick={onAnalyzeGap}
              disabled={state.isAnalyzingGap || !state.skillProfile || !state.targetRole.trim()}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors disabled:opacity-50 cursor-pointer"
            >
              Calculate Gap & Learning Path
            </button>
          </div>
        </div>

        {/* Results View */}
        <div className="lg:col-span-8">
          {!gap && !state.isAnalyzingGap && (
            <div className="bg-slate-900 border border-slate-800 border-dashed rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px]">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-slate-500">
                <Map className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-slate-300 mb-1">No Gap Analysis Generated Yet</h3>
              <p className="text-xs text-slate-400 max-w-md">
                Ensure Agent #1 has audited your profile, define your target role on the left, and click <strong>Run Gap Analyst</strong>.
              </p>
            </div>
          )}

          {state.isAnalyzingGap && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px] space-y-4">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 animate-spin">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Mapping Job Requirements & Gaps...</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Comparing candidate baseline against {state.targetRole} expectations.
                </p>
              </div>
            </div>
          )}

          {gap && !state.isAnalyzingGap && (
            <div className="space-y-4">
              {/* Top Summary Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                      <Target className="w-5 h-5 text-purple-400" />
                      <span>Gap Analysis: {gap.targetRole}</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Industry: {gap.targetIndustry}</p>
                  </div>

                  <div className="flex items-center space-x-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Match Score</p>
                      <p className={`text-xl font-black ${gap.matchPercentage >= 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {gap.matchPercentage}%
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full border-2 border-purple-500/40 flex items-center justify-center text-purple-400 font-bold text-xs bg-purple-500/10">
                      {gap.matchPercentage}%
                    </div>
                  </div>
                </div>

                {/* Skills Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-bold text-emerald-400 mb-2 flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Already Matched Skills ({gap.matchedSkills.length})</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {gap.matchedSkills.map((sk, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[11px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-lg">
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-bold text-rose-400 mb-2 flex items-center space-x-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Critical Missing Gaps ({gap.criticalGaps.length})</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {gap.criticalGaps.map((sk, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[11px] bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded-lg font-medium">
                          ✕ {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Learning Path */}
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-200 mb-2.5 flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                    <span>Recommended Learning Resources & Projects</span>
                  </h4>

                  <div className="space-y-2">
                    {gap.learningPath.map((item, idx) => {
                      const priorityColors: Record<string, string> = {
                        High: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
                        Medium: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
                        Low: 'bg-slate-800 text-slate-300 border-slate-700',
                      };

                      return (
                        <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-purple-500/10 text-purple-300 rounded border border-purple-500/20">
                                {item.type}
                              </span>
                              <h5 className="text-xs font-semibold text-slate-200">{item.title}</h5>
                            </div>
                            <p className="text-[11px] text-slate-400">{item.providerOrDesc}</p>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                              ⏱️ {item.duration}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${priorityColors[item.priority] || priorityColors.Medium}`}>
                              {item.priority} Priority
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Roadmap */}
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-200 mb-2.5 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Execution Roadmap</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {gap.actionRoadmap.map((phase, idx) => (
                      <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">{phase.timeframe}</span>
                          <span className="text-[10px] text-slate-400">{phase.focusArea}</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-200">{phase.phaseName}</h5>
                        <ul className="space-y-1 pt-1 border-t border-slate-900">
                          {phase.actions.map((act, aIdx) => (
                            <li key={aIdx} className="text-[11px] text-slate-300 flex items-start space-x-1.5">
                              <span className="text-purple-400 font-bold mt-0.5">•</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strategic Advice */}
                {gap.strategicAdvice && (
                  <div className="p-3.5 bg-purple-500/10 border border-purple-500/20 rounded-xl mb-4">
                    <h5 className="text-xs font-bold text-purple-300 mb-1 flex items-center space-x-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                      <span>Strategic Career Advice</span>
                    </h5>
                    <p className="text-xs text-slate-300 leading-relaxed">{gap.strategicAdvice}</p>
                  </div>
                )}

                {/* Proceed to Agent 3 */}
                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={onProceedToResume}
                    id="proceed-to-resume-btn"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    <span>Proceed to Agent 3: Resume Optimizer</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

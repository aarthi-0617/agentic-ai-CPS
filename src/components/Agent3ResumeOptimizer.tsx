import React, { useState } from 'react';
import { FileCheck, Sparkles, TrendingUp, Check, Copy, Download, ArrowRight, Lightbulb, FileText, FileCode } from 'lucide-react';
import { SystemState } from '../types';

interface Agent3ResumeOptimizerProps {
  state: SystemState;
  onOptimizeResume: () => void;
  onProceedToInterview: () => void;
}

export const Agent3ResumeOptimizer: React.FC<Agent3ResumeOptimizerProps> = ({
  state,
  onOptimizeResume,
  onProceedToInterview,
}) => {
  const opt = state.resumeOptimization;
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'comparison' | 'full'>('comparison');

  const handleCopy = () => {
    if (!opt?.formattedResumeMarkdown) return;
    navigator.clipboard.writeText(opt.formattedResumeMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!opt?.formattedResumeMarkdown) return;
    const blob = new Blob([opt.formattedResumeMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Optimized_Resume_${state.targetRole.replace(/\s+/g, '_')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6">
      {/* Agent Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 rounded uppercase tracking-wider">
                  Agent #3
                </span>
                <h2 className="text-xl font-bold text-white">The Resume Optimizer Agent</h2>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                <strong>Job:</strong> Rewrites your resume to tailor it directly to {state.targetRole || 'your target role'}, incorporating ATS industry keywords and framing achievements into STAR bullet points.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onOptimizeResume}
              disabled={state.isOptimizingResume || !state.rawInputText.trim()}
              id="run-resume-optimizer-btn"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${state.isOptimizingResume ? 'animate-spin' : ''}`} />
              <span>{state.isOptimizingResume ? 'Optimizing Resume...' : 'Run Resume Optimizer'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      {!opt && !state.isOptimizingResume && (
        <div className="bg-slate-900 border border-slate-800 border-dashed rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px]">
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-slate-500">
            <FileCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-300 mb-1">No Resume Optimization Generated Yet</h3>
          <p className="text-xs text-slate-400 max-w-md mb-4">
            Click <strong>Run Resume Optimizer</strong> to rewrite your resume with ATS keywords and impact metrics specifically for {state.targetRole || 'your target role'}.
          </p>
          <button
            onClick={onOptimizeResume}
            disabled={!state.rawInputText.trim()}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors cursor-pointer disabled:opacity-50"
          >
            Optimize Resume Now
          </button>
        </div>
      )}

      {state.isOptimizingResume && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px] space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-spin">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">Optimizing Resume & Injecting ATS Keywords...</h3>
            <p className="text-xs text-slate-400 mt-1">
              Reframing bullet points into high-impact STAR metrics for {state.targetRole}.
            </p>
          </div>
        </div>
      )}

      {opt && !state.isOptimizingResume && (
        <div className="space-y-6">
          {/* Top Score Comparison Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* ATS Score Before vs After */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">ATS Score Before</p>
                <p className="text-2xl font-black text-slate-400 line-through mt-1">{opt.atsScoreBefore}/100</p>
              </div>

              <div className="text-right">
                <p className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider flex items-center justify-end space-x-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>ATS Score After</span>
                </p>
                <p className="text-3xl font-black text-emerald-400 mt-1">{opt.atsScoreAfter}/100</p>
              </div>
            </div>

            {/* Added ATS Keywords */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:col-span-2">
              <p className="text-xs font-bold text-slate-200 mb-2">High-Impact Keywords Injecting for ATS Clearance:</p>
              <div className="flex flex-wrap gap-1.5">
                {opt.keyAtsKeywordsAdded.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-[11px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-lg font-medium"
                  >
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Mode Selector Tabs */}
          <div className="flex items-center justify-between bg-slate-900 p-2 rounded-xl border border-slate-800">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('comparison')}
                id="view-comparison-btn"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer ${
                  viewMode === 'comparison'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>STAR Improvements Breakdown</span>
              </button>

              <button
                onClick={() => setViewMode('full')}
                id="view-full-resume-btn"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer ${
                  viewMode === 'full'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Formatted Markdown Resume</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                id="copy-resume-btn"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 flex items-center space-x-1 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>

              <button
                onClick={handleDownload}
                id="download-resume-btn"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-indigo-400" />
                <span>Download .MD</span>
              </button>
            </div>
          </div>

          {/* View Mode 1: STAR Comparison */}
          {viewMode === 'comparison' && (
            <div className="space-y-4">
              {/* Executive Summary */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h4 className="text-xs font-bold text-slate-300 mb-2">Tailored Executive Summary</h4>
                <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-serif">
                  {opt.tailoredSummary}
                </p>
              </div>

              {/* Bullet Point Improvements */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-bold text-slate-200 flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>STAR Bullet Point Transformations ({opt.bulletPointImprovements.length})</span>
                </h4>

                <div className="space-y-3">
                  {opt.bulletPointImprovements.map((bp, idx) => (
                    <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                      {bp.original && (
                        <div>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Original Version</p>
                          <p className="text-xs text-slate-400 line-through bg-slate-900/60 p-2 rounded border border-slate-800/80 mt-1 font-mono">
                            {bp.original}
                          </p>
                        </div>
                      )}

                      <div>
                        <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1">
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Optimized ATS STAR Bullet</span>
                        </p>
                        <p className="text-xs text-slate-100 font-medium bg-emerald-500/5 p-2.5 rounded border border-emerald-500/20 mt-1">
                          {bp.optimized}
                        </p>
                      </div>

                      <div className="text-[11px] text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                        ✨ <strong>Impact Focus:</strong> {bp.impactHighlight}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section Suggestions */}
              {opt.sectionSuggestions && opt.sectionSuggestions.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h4 className="text-xs font-bold text-slate-200 mb-3 flex items-center space-x-2">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    <span>Formatting & Section Enhancement Tips</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {opt.sectionSuggestions.map((sug, idx) => (
                      <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                        <span className="text-xs font-bold text-emerald-400">{sug.section}</span>
                        <p className="text-xs text-slate-300 mt-1">{sug.tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* View Mode 2: Full Rendered Markdown */}
          {viewMode === 'full' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner overflow-x-auto">
              {opt.formattedResumeMarkdown}
            </div>
          )}

          {/* Proceed to Agent 4 */}
          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={onProceedToInterview}
              id="proceed-to-interview-btn"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer"
            >
              <span>Proceed to Agent 4: Interview Coach</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

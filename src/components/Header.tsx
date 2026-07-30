import React from 'react';
import { Cpu, Sparkles, Code2, RefreshCw, Layers } from 'lucide-react';
import { SAMPLE_PROFILES, SampleProfile } from '../data/sampleProfiles';

interface HeaderProps {
  onSelectSample: (sample: SampleProfile) => void;
  onRunFullPipeline: () => void;
  onOpenArchitecture: () => void;
  onReset: () => void;
  isOrchestrating: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectSample,
  onRunFullPipeline,
  onOpenArchitecture,
  onReset,
  isOrchestrating,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Brand & Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  Multi-Agent Career System
                </h1>
                <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                  Gemini 3.6
                </span>
              </div>
              <p className="text-xs text-slate-400">
                4-Agent Orchestrated Pipeline: Auditor → Gap Analyst → Optimizer → Interview Coach
              </p>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Presets Dropdown */}
            <div className="relative group">
              <select
                onChange={(e) => {
                  const found = SAMPLE_PROFILES.find((p) => p.id === e.target.value);
                  if (found) onSelectSample(found);
                }}
                defaultValue=""
                className="bg-slate-800 border border-slate-700 hover:border-slate-600 text-xs text-slate-200 rounded-lg px-3 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                id="sample-preset-select"
              >
                <option value="" disabled>
                  ⚡ Load Sample Profile...
                </option>
                {SAMPLE_PROFILES.map((sample) => (
                  <option key={sample.id} value={sample.id}>
                    {sample.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Run Full Pipeline */}
            <button
              onClick={onRunFullPipeline}
              disabled={isOrchestrating}
              id="run-full-pipeline-btn"
              className="inline-flex items-center space-x-1.5 px-3 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isOrchestrating ? 'animate-spin' : ''}`} />
              <span>{isOrchestrating ? 'Orchestrating 4 Agents...' : 'Auto-Run All 4 Agents'}</span>
            </button>

            {/* View Architecture & Code */}
            <button
              onClick={onOpenArchitecture}
              id="view-architecture-btn"
              className="inline-flex items-center space-x-1 px-3 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-medium rounded-lg transition-colors cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>System Code & Algorithm</span>
            </button>

            {/* Reset */}
            <button
              onClick={onReset}
              title="Reset System State"
              id="reset-system-btn"
              className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

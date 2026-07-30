import React from 'react';
import { Search, Sparkles, Award, Zap, Code, UserCheck, ArrowRight, Upload } from 'lucide-react';
import { SystemState } from '../types';
import { SAMPLE_PROFILES } from '../data/sampleProfiles';

interface Agent1SkillAuditorProps {
  state: SystemState;
  onChangeInputText: (text: string) => void;
  onAuditSkills: () => void;
  onProceedToGap: () => void;
  onSelectSample: (sample: any) => void;
}

export const Agent1SkillAuditor: React.FC<Agent1SkillAuditorProps> = ({
  state,
  onChangeInputText,
  onAuditSkills,
  onProceedToGap,
  onSelectSample,
}) => {
  const profile = state.skillProfile;

  return (
    <div className="space-y-6">
      {/* Agent Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded uppercase tracking-wider">
                  Agent #1
                </span>
                <h2 className="text-xl font-bold text-white">The Skill Auditor Agent</h2>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                <strong>Job:</strong> Assesses your professional starting point by extracting core strengths, soft skills, and technical abilities from your resume or experience list.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onAuditSkills}
              disabled={state.isAuditing || !state.rawInputText.trim()}
              id="run-skill-auditor-btn"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${state.isAuditing ? 'animate-spin' : ''}`} />
              <span>{state.isAuditing ? 'Auditing Skills...' : 'Run Skill Auditor'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <label htmlFor="raw-experience-input" className="text-sm font-semibold text-slate-200 flex items-center space-x-2">
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>Input Resume / LinkedIn / Notes</span>
              </label>
              <span className="text-[11px] text-slate-400">
                {state.rawInputText.length} chars
              </span>
            </div>

            {/* Quick Presets */}
            <div className="mb-3">
              <p className="text-[11px] text-slate-400 mb-2 font-medium">Or pick a quick demo profile:</p>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_PROFILES.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => onSelectSample(sample)}
                    id={`sample-btn-${sample.id}`}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg transition-colors cursor-pointer"
                  >
                    ⚡ {sample.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              id="raw-experience-input"
              value={state.rawInputText}
              onChange={(e) => onChangeInputText(e.target.value)}
              placeholder="Paste your existing resume text, LinkedIn experience section, or a bulleted list of past projects and technical tools..."
              rows={12}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono leading-relaxed"
            />

            <div className="mt-3 flex items-center justify-between">
              <p className="text-[11px] text-slate-400">
                Supports resumes, project summaries, and LinkedIn text export.
              </p>
              <button
                onClick={onAuditSkills}
                disabled={state.isAuditing || !state.rawInputText.trim()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                Analyze Profile
              </button>
            </div>
          </div>
        </div>

        {/* Audit Output View */}
        <div className="lg:col-span-7">
          {!profile && !state.isAuditing && (
            <div className="bg-slate-900 border border-slate-800 border-dashed rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px]">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-slate-500">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-slate-300 mb-1">No Skill Audit Generated Yet</h3>
              <p className="text-xs text-slate-400 max-w-md mb-4">
                Paste candidate details on the left or select a sample profile, then click <strong>Run Skill Auditor</strong> to extract your profile baseline.
              </p>
            </div>
          )}

          {state.isAuditing && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px] space-y-4">
              <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 animate-spin">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Auditing Professional Profile...</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Extracting core strengths, technical abilities, soft skills, and key achievements.
                </p>
              </div>
            </div>
          )}

          {profile && !state.isAuditing && (
            <div className="space-y-4">
              {/* Profile Card Summary & Baseline Score */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                      <UserCheck className="w-5 h-5 text-indigo-400" />
                      <span>Audited Skill Baseline</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Estimated ~{profile.experienceYearsEstimate} years of relevant industry experience
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Baseline Score</p>
                      <p className="text-xl font-black text-indigo-400">{profile.baselineScore}/100</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border-2 border-indigo-500/40 flex items-center justify-center text-indigo-400 font-bold text-xs bg-indigo-500/10">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800/80 mb-4">
                  {profile.summary}
                </p>

                {/* Core Strengths & Soft Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center space-x-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Core Technical Strengths</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.coreStrengths.map((str, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-[11px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-lg font-medium"
                        >
                          {str}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center space-x-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Soft Skills & Domain</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.softSkills.map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-[11px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-lg"
                        >
                          {sk}
                        </span>
                      ))}
                      {profile.domainExpertise.map((dom, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-[11px] bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-lg"
                        >
                          {dom}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technical Abilities Grid */}
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center space-x-1.5">
                    <Code className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Technical Skill Matrix ({profile.technicalAbilities.length})</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {profile.technicalAbilities.map((tech, idx) => {
                      const levelColors: Record<string, string> = {
                        Expert: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
                        Advanced: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
                        Intermediate: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
                        Beginner: 'bg-slate-800 text-slate-400 border-slate-700',
                      };

                      return (
                        <div
                          key={idx}
                          className="p-2 bg-slate-950 border border-slate-800 rounded-xl flex flex-col justify-between"
                        >
                          <span className="text-xs font-semibold text-slate-200 truncate">{tech.name}</span>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[9px] text-slate-500 truncate">{tech.category}</span>
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                                levelColors[tech.level] || levelColors.Intermediate
                              }`}
                            >
                              {tech.level}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Key Achievements */}
                {profile.keyAchievements && profile.keyAchievements.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-xs font-bold text-slate-300 mb-2">Key Extracted Achievements</h4>
                    <ul className="space-y-1">
                      {profile.keyAchievements.map((ach, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2">
                          <span className="text-indigo-400 font-bold mt-0.5">•</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Proceed to Agent 2 */}
                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={onProceedToGap}
                    id="proceed-to-gap-btn"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    <span>Proceed to Agent 2: Gap Analyst</span>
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

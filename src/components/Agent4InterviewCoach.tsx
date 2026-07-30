import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Sparkles, Award, ArrowRight, CheckCircle2, RefreshCw, Volume2, HelpCircle, ShieldCheck } from 'lucide-react';
import { SystemState, InterviewQuestion, AnswerFeedback } from '../types';

interface Agent4InterviewCoachProps {
  state: SystemState;
  onGenerateQuestions: () => void;
  onEvaluateAnswer: (question: InterviewQuestion, answerText: string) => void;
  onSelectQuestionIndex: (idx: number) => void;
}

export const Agent4InterviewCoach: React.FC<Agent4InterviewCoachProps> = ({
  state,
  onGenerateQuestions,
  onEvaluateAnswer,
  onSelectQuestionIndex,
}) => {
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  const questions = state.interviewQuestions;
  const currentIdx = state.currentQuestionIndex;
  const currentQuestion = questions[currentIdx] || null;
  const currentFeedbackData = currentQuestion ? state.interviewAnswers[currentQuestion.id] : null;

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setVoiceSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setCurrentAnswer((prev) => (prev ? prev + ' ' + transcript : transcript));
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoiceRecording = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error('Error starting speech recognition:', e);
      }
    }
  };

  const handleSubmit = () => {
    if (!currentQuestion || !currentAnswer.trim()) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    onEvaluateAnswer(currentQuestion, currentAnswer);
  };

  // Reset local answer box when question index changes or feedback loads
  useEffect(() => {
    if (currentFeedbackData) {
      setCurrentAnswer(currentFeedbackData.userResponse);
    } else {
      setCurrentAnswer('');
    }
  }, [currentIdx, currentFeedbackData]);

  // Calculate overall session progress
  const answeredCount = Object.keys(state.interviewAnswers).length;
  const totalCount = questions.length;

  return (
    <div className="space-y-6">
      {/* Agent Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded uppercase tracking-wider">
                  Agent #4
                </span>
                <h2 className="text-xl font-bold text-white">The Interview Coach Agent</h2>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                <strong>Job:</strong> Simulates a live job evaluation with role-specific questions for {state.targetRole || 'your target role'}. Accepts text or live voice answers and gives instant STAR-method feedback.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onGenerateQuestions}
              disabled={state.isGeneratingInterview}
              id="generate-interview-questions-btn"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${state.isGeneratingInterview ? 'animate-spin' : ''}`} />
              <span>{questions.length > 0 ? 'Re-Generate Questions' : 'Start Mock Interview'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Simulator View */}
      {questions.length === 0 && !state.isGeneratingInterview && (
        <div className="bg-slate-900 border border-slate-800 border-dashed rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px]">
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-slate-500">
            <Mic className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-300 mb-1">Interview Session Ready</h3>
          <p className="text-xs text-slate-400 max-w-md mb-4">
            Click <strong>Start Mock Interview</strong> to generate realistic technical, behavioral, and situational questions tailored to {state.targetRole || 'your role'}.
          </p>
          <button
            onClick={onGenerateQuestions}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors cursor-pointer"
          >
            Generate Custom Questions
          </button>
        </div>
      )}

      {state.isGeneratingInterview && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[420px] space-y-4">
          <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 animate-spin">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">Generating Mock Interview Deck...</h3>
            <p className="text-xs text-slate-400 mt-1">
              Constructing technical & behavioral evaluation questions for {state.targetRole}.
            </p>
          </div>
        </div>
      )}

      {questions.length > 0 && !state.isGeneratingInterview && (
        <div className="space-y-6">
          {/* Question Deck Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-300">Question Deck ({answeredCount}/{totalCount} Completed):</span>
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
              {questions.map((q, idx) => {
                const isAns = !!state.interviewAnswers[q.id];
                const isCur = idx === currentIdx;

                return (
                  <button
                    key={q.id}
                    onClick={() => onSelectQuestionIndex(idx)}
                    id={`question-tab-${idx}`}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer border ${
                      isCur
                        ? 'bg-indigo-600 text-white border-indigo-500 ring-2 ring-indigo-500/30'
                        : isAns
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {isAns ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <span>Q{idx + 1}</span>}
                    <span className="hidden md:inline truncate max-w-[80px]">{q.type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question & Answer Workspace */}
          {currentQuestion && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Question & Input Box */}
              <div className="lg:col-span-6 space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                  {/* Category & Competency */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded uppercase tracking-wider">
                      Question {currentIdx + 1} of {questions.length} • {currentQuestion.type}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Target: {currentQuestion.targetCompetency}
                    </span>
                  </div>

                  {/* Main Question Text */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white leading-snug">
                      "{currentQuestion.question}"
                    </h3>
                    <p className="text-xs text-slate-400 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 flex items-start space-x-2">
                      <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span><strong>Hiring Context:</strong> {currentQuestion.context}</span>
                    </p>
                  </div>

                  {/* Answer Input Area */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="interview-answer-input" className="text-xs font-semibold text-slate-200">
                        Your Answer (Text or Live Speech)
                      </label>

                      {voiceSupported && (
                        <button
                          onClick={toggleVoiceRecording}
                          id="voice-recording-toggle-btn"
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
                            isListening
                              ? 'bg-rose-500 text-white animate-pulse'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-750 border border-slate-700'
                          }`}
                        >
                          {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-indigo-400" />}
                          <span>{isListening ? 'Recording... (Click to Stop)' : 'Speak Answer'}</span>
                        </button>
                      )}
                    </div>

                    <textarea
                      id="interview-answer-input"
                      value={currentAnswer}
                      onChange={(e) => setCurrentAnswer(e.target.value)}
                      placeholder="Type your response or click 'Speak Answer' to speak into your microphone using the STAR method (Situation, Task, Action, Result)..."
                      rows={8}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed font-sans"
                    />

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] text-slate-500">
                        {currentAnswer.split(/\s+/).filter(Boolean).length} words
                      </span>

                      <button
                        onClick={handleSubmit}
                        disabled={state.isEvaluatingAnswer || !currentAnswer.trim()}
                        id="submit-interview-answer-btn"
                        className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Sparkles className={`w-3.5 h-3.5 ${state.isEvaluatingAnswer ? 'animate-spin' : ''}`} />
                        <span>{state.isEvaluatingAnswer ? 'Evaluating Answer...' : 'Submit Answer to Coach'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback Display */}
              <div className="lg:col-span-6">
                {!currentFeedbackData && !state.isEvaluatingAnswer && (
                  <div className="bg-slate-900 border border-slate-800 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-slate-500">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-1">Awaiting Response</h4>
                    <p className="text-xs text-slate-400 max-w-xs">
                      Provide your answer on the left and submit to receive instant AI feedback, STAR breakdown, and model answer.
                    </p>
                  </div>
                )}

                {state.isEvaluatingAnswer && (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[400px] space-y-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 animate-spin">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">Analyzing Answer Quality & Tone...</h4>
                    <p className="text-xs text-slate-400">Evaluating technical content, clarity, and STAR structure.</p>
                  </div>
                )}

                {currentFeedbackData && !state.isEvaluatingAnswer && (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    {/* Feedback Header & Scores */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                      <div>
                        <h4 className="text-sm font-bold text-white flex items-center space-x-1.5">
                          <Award className="w-4 h-4 text-indigo-400" />
                          <span>Evaluation Feedback</span>
                        </h4>
                        <p className="text-[11px] text-slate-400">Q{currentIdx + 1} Assessment</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="text-center px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg">
                          <p className="text-[9px] text-slate-400">Content</p>
                          <p className="text-xs font-bold text-indigo-400">{currentFeedbackData.feedback.contentScore}%</p>
                        </div>

                        <div className="text-center px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg">
                          <p className="text-[9px] text-slate-400">Clarity</p>
                          <p className="text-xs font-bold text-cyan-400">{currentFeedbackData.feedback.clarityScore}%</p>
                        </div>

                        <div className="text-center px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg">
                          <p className="text-[9px] text-slate-400">STAR</p>
                          <p className="text-xs font-bold text-purple-400">{currentFeedbackData.feedback.starScore}%</p>
                        </div>

                        <div className="text-center px-3 py-1 bg-indigo-600 rounded-lg text-white">
                          <p className="text-[9px] font-semibold uppercase">Total</p>
                          <p className="text-sm font-black">{currentFeedbackData.feedback.score}/100</p>
                        </div>
                      </div>
                    </div>

                    {/* Strengths & Improvements */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-1">
                        <h5 className="text-[11px] font-bold text-emerald-300">✓ Key Strengths</h5>
                        <ul className="space-y-1">
                          {currentFeedbackData.feedback.strengths.map((str, sIdx) => (
                            <li key={sIdx} className="text-[11px] text-slate-300 flex items-start space-x-1">
                              <span className="text-emerald-400">•</span>
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1">
                        <h5 className="text-[11px] font-bold text-amber-300">💡 Areas for Improvement</h5>
                        <ul className="space-y-1">
                          {currentFeedbackData.feedback.improvements.map((imp, iIdx) => (
                            <li key={iIdx} className="text-[11px] text-slate-300 flex items-start space-x-1">
                              <span className="text-amber-400">•</span>
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* STAR Method Breakdown */}
                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                      <h5 className="text-[11px] font-bold text-purple-300 uppercase tracking-wider">
                        STAR Structure Deconstruction
                      </h5>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                        <div className="p-2 bg-slate-900 rounded border border-slate-800">
                          <span className="font-bold text-indigo-400 block mb-0.5">Situation & Task</span>
                          <span className="text-slate-300">{currentFeedbackData.feedback.starBreakdown.situationTask}</span>
                        </div>

                        <div className="p-2 bg-slate-900 rounded border border-slate-800">
                          <span className="font-bold text-cyan-400 block mb-0.5">Action Taken</span>
                          <span className="text-slate-300">{currentFeedbackData.feedback.starBreakdown.action}</span>
                        </div>

                        <div className="p-2 bg-slate-900 rounded border border-slate-800">
                          <span className="font-bold text-emerald-400 block mb-0.5">Result & Impact</span>
                          <span className="text-slate-300">{currentFeedbackData.feedback.starBreakdown.result}</span>
                        </div>
                      </div>
                    </div>

                    {/* Model Answer */}
                    <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                      <h5 className="text-[11px] font-bold text-indigo-300 mb-1 flex items-center space-x-1">
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Ideal STAR Model Answer</span>
                      </h5>
                      <p className="text-xs text-slate-200 leading-relaxed italic">
                        "{currentFeedbackData.feedback.idealResponseSample}"
                      </p>
                    </div>

                    {/* Next Question Navigation */}
                    {currentIdx < questions.length - 1 && (
                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => onSelectQuestionIndex(currentIdx + 1)}
                          id="next-interview-question-btn"
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <span>Next Question (Q{currentIdx + 2})</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Sparkles, Cpu, Layers, DollarSign, Clock, CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { AiProposal } from '../types';
import aiBoxImg from '../assets/images/ai_proposal_box_graphic_1785420152660.jpg';

export const AiEstimatorSection: React.FC = () => {
  const [projectName, setProjectName] = useState('');
  const [projectType, setProjectType] = useState('Custom Software Development');
  const [description, setDescription] = useState('');
  const [timeline, setTimeline] = useState('3-6 Months');
  const [budgetRange, setBudgetRange] = useState('RM 50,000 - RM 100,000');
  
  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState<AiProposal | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Please provide a brief description of your project requirements.');
      return;
    }

    setLoading(true);
    setError(null);
    setProposal(null);

    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectName, projectType, description, timeline, budgetRange })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate AI estimate.');
      }

      setProposal(data.proposal);
    } catch (err: any) {
      setError(err.message || 'An error occurred while generating the estimate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="estimator" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#2400FF]/15 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#9D00FF]/15 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#2400FF]/15 border border-[#9D00FF]/40 text-[#9D00FF] text-xs font-semibold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#9D00FF] animate-pulse" />
            <span>AI-Powered Project Scoping</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Instant AI Solution & Cost Estimator
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Describe your software vision or business challenge below. Our AI consultant powered by Gemini will instantly outline a tailored technical architecture, timeline, and investment breakdown.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Input Form Outer Box (4-Color Animated Running Border) */}
          <div className="lg:col-span-6 p-[2px] rounded-2xl four-color-animated-border shadow-2xl shadow-[#2400FF]/20">
            <div className="bg-slate-900/95 rounded-[14px] p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#2400FF] via-[#9D00FF] to-[#00FF87]" />
              
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-3 h-3 rounded-full bg-[#00FF87] animate-pulse" />
                <span className="text-xs font-mono uppercase font-semibold text-[#00FF87] tracking-wider">Interactive Estimator Box</span>
              </div>

              <form onSubmit={handleGenerateEstimate} className="space-y-5">
                
                {/* 1. Project Name / Concept */}
                <div className="p-[2px] rounded-xl four-color-animated-border shadow-md">
                  <div className="p-4 rounded-[10px] bg-slate-950/95">
                    <label className="block text-sm font-medium text-emerald-300 mb-2">Project Name / Concept</label>
                    <input
                      type="text"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="e.g. Enterprise Logistics ERP & AI Bot"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87] transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* 2. Primary Solution Domain */}
                <div className="p-[2px] rounded-xl four-color-animated-border shadow-md">
                  <div className="p-4 rounded-[10px] bg-slate-950/95">
                    <label className="block text-sm font-medium text-red-300 mb-2">Primary Solution Domain</label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-red-400 transition-colors text-sm"
                    >
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Web & Mobile Application Development">Web & Mobile Application Development</option>
                      <option value="AI & Intelligent Automation">AI & Intelligent Automation</option>
                      <option value="Cloud Solutions & DevOps">Cloud Solutions & DevOps</option>
                      <option value="Blockchain & Web3">Blockchain & Web3 Technologies</option>
                      <option value="UI/UX Design & Product Experience">UI/UX Design & Product Experience</option>
                    </select>
                  </div>
                </div>

                {/* 3. Project Requirements & Objectives */}
                <div className="p-[2px] rounded-xl four-color-animated-border shadow-md">
                  <div className="p-4 rounded-[10px] bg-slate-950/95">
                    <label className="block text-sm font-medium text-pink-300 mb-2">Project Requirements & Objectives *</label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what you want to build, key user workflows, integrations needed, and expected business outcomes..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-pink-400 transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* 4. Target Timeline */}
                  <div className="p-[2px] rounded-xl four-color-animated-border shadow-md">
                    <div className="p-4 rounded-[10px] bg-slate-950/95 h-full">
                      <label className="block text-sm font-medium text-amber-300 mb-2">Target Timeline</label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400 transition-colors text-sm"
                      >
                        <option value="1-3 Months (Rapid MVP)">1-3 Months (Rapid MVP)</option>
                        <option value="3-6 Months (Standard Enterprise)">3-6 Months (Standard Enterprise)</option>
                        <option value="6+ Months (Large Scale Transformation)">6+ Months (Large Scale Transformation)</option>
                      </select>
                    </div>
                  </div>

                  {/* 5. Budget Target (MYR) */}
                  <div className="p-[2px] rounded-xl four-color-animated-border shadow-md">
                    <div className="p-4 rounded-[10px] bg-slate-950/95 h-full">
                      <label className="block text-sm font-medium text-emerald-300 mb-2">Budget Target (MYR)</label>
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-400 transition-colors text-sm"
                      >
                        <option value="RM 30,000 - RM 60,000">RM 30,000 - RM 60,000</option>
                        <option value="RM 60,000 - RM 150,000">RM 60,000 - RM 150,000</option>
                        <option value="RM 150,000+ (Enterprise)">RM 150,000+ (Enterprise)</option>
                        <option value="Flexible / Custom">Flexible / Custom</option>
                      </select>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-800 text-rose-300 text-sm flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-pink-600 to-amber-600 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:opacity-95 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analyzing with Gemini AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate AI Proposal & Estimate</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

          {/* Output Proposal Display Box */}
          <div className="lg:col-span-6">
            {proposal ? (
              <div className="p-[2px] rounded-2xl four-color-animated-border shadow-2xl">
                <div className="bg-slate-900/95 rounded-[14px] p-6 sm:p-8 space-y-6 animate-in fade-in duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-pink-500" />
                  
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-pink-400" />
                      <h3 className="text-lg font-bold text-white">AI Technical Proposal</h3>
                    </div>
                    <span className="text-xs font-mono bg-pink-950/90 text-pink-400 px-3 py-1 rounded-full border border-pink-700/60">
                      Pearl Trinity Certified
                    </span>
                  </div>

                  {/* Executive Summary Box */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Executive Summary</h4>
                    <div className="p-[2px] rounded-xl four-color-animated-border">
                      <p className="text-sm text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-[10px]">
                        {proposal.executiveSummary}
                      </p>
                    </div>
                  </div>

                  {/* Metrics: Timeline & Cost */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-[2px] rounded-xl four-color-animated-border">
                      <div className="bg-slate-950 p-4 rounded-[10px] h-full">
                        <div className="flex items-center space-x-2 text-emerald-400 text-xs font-medium mb-1">
                          <Clock className="w-4 h-4 text-emerald-400" />
                          <span>Estimated Timeline</span>
                        </div>
                        <div className="text-lg font-bold text-white">{proposal.estimatedTimelineWeeks}</div>
                      </div>
                    </div>

                    <div className="p-[2px] rounded-xl four-color-animated-border">
                      <div className="bg-slate-950 p-4 rounded-[10px] h-full">
                        <div className="flex items-center space-x-2 text-amber-400 text-xs font-medium mb-1">
                          <DollarSign className="w-4 h-4 text-amber-400" />
                          <span>Investment Range</span>
                        </div>
                        <div className="text-lg font-bold text-white">{proposal.estimatedCostMYR}</div>
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recommended Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {proposal.recommendedTechStack.map((tech, idx) => (
                        <span key={idx} className="text-xs font-medium px-3 py-1.5 bg-slate-950 text-pink-300 border border-pink-500/30 rounded-lg">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Phases */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Implementation Roadmap</h4>
                    <div className="space-y-2">
                      {proposal.keyPhases.map((phase, idx) => {
                        return (
                          <div key={idx} className="p-[2px] rounded-xl four-color-animated-border">
                            <div className="p-3 rounded-[10px] bg-slate-950 flex items-start justify-between">
                              <div>
                                <div className="text-sm font-semibold text-white flex items-center space-x-2">
                                  <span className="w-5 h-5 rounded-full bg-slate-900 text-[#00FF87] text-xs flex items-center justify-center font-mono border border-[#00FF87]">
                                    {idx + 1}
                                  </span>
                                  <span>{phase.phaseName}</span>
                                </div>
                                <p className="text-xs text-slate-400 mt-1 pl-7">{phase.description}</p>
                              </div>
                              <span className="text-xs font-mono text-[#00FF87] bg-slate-900 px-2.5 py-1 rounded border border-[#00FF87]/60 shrink-0 ml-2">
                                {phase.duration}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <p className="text-xs text-slate-400">Ready to transform this proposal into reality?</p>
                    <a
                      href="#contact"
                      className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-pink-600 text-white text-sm font-semibold rounded-xl shadow-lg hover:opacity-95 transition-all flex items-center space-x-2"
                    >
                      <span>Connect with Team</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              </div>
            ) : (
              <div className="p-[2px] rounded-2xl four-color-animated-border shadow-2xl h-full min-h-[480px]">
                <div className="h-full bg-slate-900/95 rounded-[14px] p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-5 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#2400FF] via-[#9D00FF] to-[#00FF87]" />
                  
                  {/* AI Image Frame with 4-Color Animated Running Border */}
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48 p-[2px] rounded-2xl four-color-animated-border shadow-xl group-hover:scale-105 transition-transform duration-300">
                    <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-slate-950">
                      <img 
                        src={aiBoxImg} 
                        alt="AI Engine Neural Network" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-slate-950/80 border border-[#00FF87] text-[10px] font-mono text-[#00FF87] font-bold flex items-center space-x-1 shadow-md shadow-[#00FF87]/20">
                        <Sparkles className="w-3 h-3 text-[#00FF87] animate-spin" />
                        <span>AI READY</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Your Proposal Awaits</h3>
                    <p className="text-slate-300 text-sm max-w-sm">
                      Fill in your project requirements on the left and click generate to receive an instant tailored AI scope and estimate from Pearl Trinity.
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 pt-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2400FF] animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9D00FF] animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00FF87] animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse" />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { SOLUTIONS } from '../data/solutionsData';
import { SolutionItem } from '../types';
import { THEME_STYLES, ThemeColor } from '../utils/themeUtils';
import { Code2, Smartphone, Cpu, Cloud, ShieldCheck, Layout, CheckCircle, ArrowUpRight, X } from 'lucide-react';
import aiSolImg from '../assets/images/blue_ai_architecture_1785417902513.jpg';
import floatingRobotImg from '../assets/images/robot_floating_left_1785420488131.jpg';

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onSelectSolution }) => {
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);

  const getIcon = (iconName: string, themeColor: ThemeColor = 'green') => {
    const iconClass = `w-6 h-6 ${THEME_STYLES[themeColor].icon}`;
    switch (iconName) {
      case 'Code2': return <Code2 className={iconClass} />;
      case 'Smartphone': return <Smartphone className={iconClass} />;
      case 'Cpu': return <Cpu className={iconClass} />;
      case 'Cloud': return <Cloud className={iconClass} />;
      case 'ShieldCheck': return <ShieldCheck className={iconClass} />;
      case 'Layout': return <Layout className={iconClass} />;
      default: return <Code2 className={iconClass} />;
    }
  };

  return (
    <section id="solutions" className="py-24 bg-slate-900/50 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#2400FF]/15 border border-[#9D00FF]/40 text-[#9D00FF] text-xs font-semibold tracking-wide uppercase">
            <span>Our Comprehensive Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Advanced Solutions Engineered for Business Impact
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            From custom software and mobile platforms to intelligent AI automation and cloud infrastructure, we deliver end-to-end technological excellence.
          </p>
        </div>

        {/* Featured Image Banner with 4-Color Animated Running Border & Glow */}
        <div className="mb-16 relative group max-w-5xl mx-auto">
          {/* Outer 4-Color Glowing Background */}
          <div className="absolute -inset-1.5 rounded-2xl four-color-animated-glow transition-all duration-500 opacity-80 group-hover:opacity-100 group-hover:blur-xl" />

          {/* 4-Color Animated Running Border */}
          <div className="relative p-[2px] rounded-2xl four-color-animated-border shadow-2xl overflow-hidden">
            <div className="relative rounded-[14px] overflow-hidden bg-slate-950">
              <img 
                src={aiSolImg} 
                alt="AI Solutions & Cloud Architecture" 
                className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-10">
                <span className="text-xs font-mono text-[#00FF87] bg-slate-950/90 px-3 py-1 rounded-md border border-[#00FF87]/80 w-fit mb-2 shadow-lg shadow-[#00FF87]/20">
                  Enterprise Innovation & Architecture
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Next-Gen Digital Transformation for Malaysian & Global Enterprises</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                  Integrating resilient microservices, secure cloud deployments, and advanced AI automation to power the future of business.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SOLUTIONS.map((sol) => {
            const color: ThemeColor = sol.themeColor || 'green';
            const theme = THEME_STYLES[color];

            return (
              <div
                key={sol.id}
                className={`group relative rounded-2xl bg-slate-900/90 border-2 ${theme.border} ${theme.shadow} ${theme.bgGradient} p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden`}
              >
                {/* Top Colored Accent Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />

                <div>
                  {/* Card Image with 4-color running gradient border */}
                  {sol.image && (
                    <div className="relative mb-6 group-hover:scale-[1.02] transition-transform">
                      <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg overflow-hidden">
                        <div className="relative h-44 rounded-[10px] overflow-hidden bg-slate-950">
                          <img 
                            src={sol.image} 
                            alt={sol.title} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-[#2400FF]/25 to-blue-900/10 pointer-events-none" />

                          {/* Left Floating Robot badge moving up and down */}
                          <div className="absolute top-2.5 left-2.5 z-20 animate-float-up-down flex items-center space-x-1.5 bg-slate-950/95 border border-[#00FF87] rounded-full p-1 pl-1 pr-2.5 shadow-lg shadow-[#00FF87]/30">
                            <div className="w-6 h-6 rounded-full overflow-hidden border border-[#00FF87] shrink-0 bg-slate-900">
                              <img 
                                src={floatingRobotImg} 
                                alt="AI Floating Agent" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <span className="text-[10px] font-mono font-bold text-[#00FF87] tracking-wider">
                              AI ACTIVE
                            </span>
                          </div>

                          <span className={`absolute bottom-3 left-3 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border ${theme.badge}`}>
                            {sol.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                      {getIcon(sol.iconName, color)}
                    </div>
                    <h3 className={`text-lg font-bold text-white ${theme.titleHover} transition-colors`}>
                      {sol.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    {sol.shortDesc}
                  </p>

                  <div className="space-y-2 mb-6">
                    {sol.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                        <CheckCircle className={`w-3.5 h-3.5 ${theme.icon} shrink-0`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedSolution(sol)}
                  className={`inline-flex items-center justify-between w-full pt-4 border-t border-slate-800 text-sm font-semibold ${theme.icon} cursor-pointer`}
                >
                  <span>View capabilities</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

      </div>

      {/* Solution Detail Modal */}
      {selectedSolution && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                  {getIcon(selectedSolution.iconName, selectedSolution.themeColor || 'green')}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedSolution.title}</h3>
                  <span className={`text-xs font-mono px-2 py-0.5 rounded border ${THEME_STYLES[selectedSolution.themeColor || 'green'].badge}`}>
                    {selectedSolution.category}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedSolution(null)}
                className="p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white border border-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {selectedSolution.image && (
                <div className="h-48 rounded-xl overflow-hidden border border-slate-800">
                  <img 
                    src={selectedSolution.image} 
                    alt={selectedSolution.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <div>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Overview</h4>
                <p className="text-slate-300 text-base leading-relaxed">{selectedSolution.fullDesc}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Key Solutions & Capabilities</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedSolution.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-sm text-slate-300">
                      <CheckCircle className={`w-4 h-4 ${THEME_STYLES[selectedSolution.themeColor || 'green'].icon} shrink-0`} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-end space-x-4">
              <button
                onClick={() => setSelectedSolution(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-medium text-sm transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const sol = selectedSolution;
                  setSelectedSolution(null);
                  onSelectSolution(sol);
                }}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#2400FF] to-[#9D00FF] text-white font-medium text-sm shadow-lg shadow-[#2400FF]/25 hover:opacity-95 transition-all cursor-pointer"
              >
                Inquire About This Solution
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

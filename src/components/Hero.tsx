import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Code2, Cloud, CheckCircle2, Globe2 } from 'lucide-react';
import heroDashboardImg from '../assets/images/blue_hero_dashboard_1785417882273.jpg';

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreSolutions: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onExploreSolutions, onOpenEstimator }) => {
  return (
    <section id="hero" className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden bg-slate-950">
      {/* Background radial glowing effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-[#2400FF]/20 via-[#9D00FF]/15 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#9D00FF]/15 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Value Prop */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium shadow-sm hover:border-[#9D00FF]/60 hover:bg-slate-800/80 hover:scale-[1.02] transition-all duration-300 cursor-default">
              <span className="flex h-2 w-2 rounded-full bg-[#2400FF] animate-ping" />
              <span className="text-[#9D00FF] font-semibold">PEARL TRINITY SDN. BHD.</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Reg: 202501046299 (1647707-X)</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Building Digital Solutions That Drive <span className="bg-gradient-to-r from-[#2400FF] via-[#7500FF] to-[#9D00FF] bg-clip-text text-transparent hover:brightness-125 transition-all duration-300 inline-block">Business Growth</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Your Partner for Software Development, AI Innovation & Digital Transformation. We transform ideas into powerful digital experiences that empower organisations to improve efficiency and scale in the digital era.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 pt-2">
              <div className="w-full sm:w-auto p-[2px] rounded-xl four-color-animated-border shadow-xl hover:scale-105 active:scale-95 transition-all duration-300">
                <button
                  onClick={onOpenConsultation}
                  className="w-full sm:w-auto px-8 py-4 rounded-[10px] bg-gradient-to-r from-[#2400FF] via-[#7500FF] to-[#9D00FF] text-white font-semibold flex items-center justify-center space-x-2 group cursor-pointer hover:brightness-110"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>

              <div className="w-full sm:w-auto p-[2px] rounded-xl four-color-animated-border shadow-xl hover:scale-105 active:scale-95 transition-all duration-300">
                <button
                  onClick={onOpenEstimator}
                  className="w-full sm:w-auto px-8 py-4 rounded-[10px] bg-slate-900 text-slate-200 font-semibold hover:bg-slate-800/90 hover:text-white flex items-center justify-center space-x-2 group cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-[#9D00FF] group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
                  <span>AI Scope Estimator</span>
                </button>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="pt-6 border-t border-slate-900 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center space-x-2.5 hover:translate-x-1 transition-transform duration-200 cursor-default">
                <CheckCircle2 className="w-5 h-5 text-[#2400FF] shrink-0" />
                <span className="text-sm text-slate-300 font-medium">Custom Software & SaaS</span>
              </div>
              <div className="flex items-center space-x-2.5 hover:translate-x-1 transition-transform duration-200 cursor-default">
                <CheckCircle2 className="w-5 h-5 text-[#9D00FF] shrink-0" />
                <span className="text-sm text-slate-300 font-medium">AI & Intelligent Automation</span>
              </div>
              <div className="flex items-center space-x-2.5 col-span-2 sm:col-span-1 hover:translate-x-1 transition-transform duration-200 cursor-default">
                <CheckCircle2 className="w-5 h-5 text-[#2400FF] shrink-0" />
                <span className="text-sm text-slate-300 font-medium">Secure Cloud Infrastructure</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Tech Card / Image Showcase */}
          <div className="lg:col-span-5 relative group/heroCard">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer 4-Color Glowing Background */}
              <div className="absolute -inset-1.5 rounded-2xl four-color-animated-glow transition-all duration-500 opacity-70 group-hover/heroCard:opacity-100 group-hover/heroCard:blur-xl" />
              
              {/* 4-Color Border Wrapper */}
              <div className="relative p-[2px] rounded-2xl four-color-animated-border shadow-2xl">
                <div className="relative rounded-[14px] bg-slate-900/95 p-4 sm:p-6 backdrop-blur-xl space-y-4">
                  
                  {/* Generated AI Image Showcase with 4-color border */}
                  <div className="relative rounded-xl overflow-hidden p-[2px] four-color-animated-border group/img">
                    <div className="relative rounded-[10px] overflow-hidden bg-slate-950">
                      <img 
                        src={heroDashboardImg} 
                        alt="Pearl Trinity Software & AI Architecture" 
                        className="w-full h-56 object-cover group-hover/img:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                        <span className="text-xs font-mono text-[#00FF87] bg-slate-950/90 px-3 py-1 rounded-md border border-[#00FF87]/80 group-hover/img:border-[#00F0FF] group-hover/img:text-[#00F0FF] transition-colors shadow-lg shadow-[#00FF87]/20">
                          Pearl Trinity Enterprise Platform
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center hover:scale-105 hover:border-[#2400FF]/80 hover:bg-slate-800/90 hover:shadow-lg hover:shadow-[#2400FF]/30 transition-all duration-300 cursor-pointer group/stat">
                      <Code2 className="w-5 h-5 text-[#2400FF] mx-auto mb-1 group-hover/stat:scale-110 transition-transform" />
                      <span className="text-[11px] text-slate-300 font-medium">Software</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center hover:scale-105 hover:border-[#9D00FF]/80 hover:bg-slate-800/90 hover:shadow-lg hover:shadow-[#9D00FF]/30 transition-all duration-300 cursor-pointer group/stat">
                      <Cpu className="w-5 h-5 text-[#9D00FF] mx-auto mb-1 group-hover/stat:scale-110 transition-transform" />
                      <span className="text-[11px] text-slate-300 font-medium">AI Apps</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center hover:scale-105 hover:border-[#00FF87]/80 hover:bg-slate-800/90 hover:shadow-lg hover:shadow-[#00FF87]/30 transition-all duration-300 cursor-pointer group/stat">
                      <Cloud className="w-5 h-5 text-[#00FF87] mx-auto mb-1 group-hover/stat:scale-110 transition-transform" />
                      <span className="text-[11px] text-slate-300 font-medium">Cloud</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <Globe2 className="w-4 h-4 text-[#00FF87]" />
                      <span>Malaysia & Regional Operations</span>
                    </div>
                    <span className="text-[#00F0FF] font-semibold tracking-wide">Innovate. Develop. Transform.</span>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

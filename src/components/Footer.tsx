import React from 'react';
import { Mail, Globe2, Shield, ArrowUpRight, MessageCircle, Bot } from 'lucide-react';
import logoImg from '../assets/images/pearl_trinity_logo_nobg_1785495356907.jpg';
import standingRobotImg from '../assets/images/standing_ai_robot_footer_1785420263169.jpg';

interface FooterProps {
  onOpenConsultation: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation, onNavigate }) => {
  return (
    <footer id="contact" className="bg-slate-950 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top CTA Banner inside footer */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-pink-950/30 border-2 border-emerald-500/50 p-6 sm:p-10 mb-16 flex flex-col lg:flex-row items-center justify-between shadow-2xl shadow-emerald-500/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-pink-500 to-amber-500" />
          
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left mb-6 lg:mb-0">
            {/* Left Standing AI Robot Graphic with 4-Color Animated Running Border */}
            <div className="p-[2px] rounded-2xl four-color-animated-border shadow-xl shrink-0">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-[14px] overflow-hidden bg-slate-950 group">
                <img 
                  src={standingRobotImg} 
                  alt="AI Assistant Standing Robot" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-1.5 left-1.5 right-1.5 px-2 py-0.5 rounded bg-slate-950/90 border border-[#00FF87] text-[9px] font-mono text-[#00FF87] font-bold flex items-center justify-center space-x-1 shadow-md shadow-[#00FF87]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse" />
                  <span>AI STANDING AGENT</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="inline-block text-xs font-semibold px-3 py-1 bg-emerald-950/90 text-emerald-400 border border-emerald-700/60 rounded-full uppercase tracking-wider">
                Let's Build Together
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ready to Accelerate Your Digital Transformation?
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Partner with Pearl Trinity Sdn. Bhd. for world-class custom software development, AI solutions, and cloud engineering.
              </p>
            </div>
          </div>

          <div className="w-full sm:w-auto p-[2px] rounded-xl four-color-animated-border shadow-xl shrink-0">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-4 rounded-[10px] bg-slate-950 text-white font-semibold hover:bg-slate-900 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Contact Pearl Trinity</span>
              <ArrowUpRight className="w-5 h-5 text-[#00FF87]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg shrink-0">
                <div className="w-10 h-10 rounded-[10px] overflow-hidden bg-transparent flex items-center justify-center">
                  <img 
                    src={logoImg} 
                    alt="Pearl Trinity Logo" 
                    className="w-full h-full object-contain mix-blend-screen bg-transparent scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div>
                <div className="p-[2px] rounded-lg four-color-animated-border shadow-md inline-block">
                  <span className="px-2.5 py-0.5 rounded-[6px] bg-slate-950 text-white font-extrabold text-sm sm:text-base tracking-tight block">
                    PEARL TRINITY SDN. BHD.
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Digital Solutions & Software Development</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed pr-4">
              Helping businesses transform ideas into powerful digital experiences through custom software, AI innovation, and secure cloud solutions.
            </p>

            <div className="p-[2px] rounded-xl four-color-animated-border shadow-xl">
              <div className="space-y-2.5 text-xs text-slate-300 font-mono bg-slate-950 p-4 rounded-[10px]">
                <div className="text-[#00FF87] font-semibold mb-1">Company Contact & Registration:</div>
                <div>Reg. No.: 202501046299 (1647707-X)</div>
                <div>Location: Malaysia</div>
                <div className="flex items-center space-x-2 pt-1">
                  <Mail className="w-3.5 h-3.5 text-[#00FF87] shrink-0" />
                  <a href="mailto:info@pearltrinity.com" className="text-[#00FF87] hover:underline">info@pearltrinity.com</a>
                </div>
                <div className="flex items-center space-x-2 pt-0.5">
                  <MessageCircle className="w-3.5 h-3.5 text-green-400 shrink-0 fill-green-400/20" />
                  <a
                    href="https://wa.me/60123456789?text=Hello%20Pearl%20Trinity!%20I%20would%20like%20to%20inquire%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 font-semibold hover:underline"
                  >
                    WhatsApp: +60 12-345 6789
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-[#9D00FF] transition-colors">
                  Solutions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('estimator')} className="hover:text-[#9D00FF] transition-colors">
                  AI Estimator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('approach')} className="hover:text-[#9D00FF] transition-colors">
                  Our Approach
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('why-us')} className="hover:text-[#9D00FF] transition-colors">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('industries')} className="hover:text-[#9D00FF] transition-colors">
                  Industries
                </button>
              </li>
            </ul>
          </div>

          {/* Core Solutions */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="hover:text-[#9D00FF] transition-colors cursor-pointer" onClick={() => onNavigate('solutions')}>Custom Software</li>
              <li className="hover:text-[#9D00FF] transition-colors cursor-pointer" onClick={() => onNavigate('solutions')}>Web & Mobile Apps</li>
              <li className="hover:text-[#9D00FF] transition-colors cursor-pointer" onClick={() => onNavigate('solutions')}>AI & Automation</li>
              <li className="hover:text-[#9D00FF] transition-colors cursor-pointer" onClick={() => onNavigate('solutions')}>Cloud Solutions</li>
              <li className="hover:text-[#9D00FF] transition-colors cursor-pointer" onClick={() => onNavigate('solutions')}>Blockchain & Web3</li>
              <li className="hover:text-[#9D00FF] transition-colors cursor-pointer" onClick={() => onNavigate('solutions')}>UI/UX Design</li>
            </ul>
          </div>

          {/* Vision & Mission */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Vision</h4>
            <p className="text-sm text-slate-300 italic leading-relaxed">
              "Creating Technology That Enables The Future. We partner with organisations to build digital solutions that are innovative, scalable, and designed for tomorrow."
            </p>
            <div className="pt-2 text-xs text-[#9D00FF] font-mono">
              Innovate. Develop. Transform.
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Pearl Trinity Sdn. Bhd. (202501046299 / 1647707-X). All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Security Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

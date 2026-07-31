import React, { useState } from 'react';
import { Sparkles, PhoneCall, Menu, X, MessageCircle } from 'lucide-react';
import logoImg from '../assets/images/pearl_trinity_logo_nobg_1785495356907.jpg';

interface NavbarProps {
  onOpenConsultation: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg group-hover:scale-105 transition-transform shrink-0">
            <div className="relative w-11 h-11 rounded-[10px] overflow-hidden bg-transparent flex items-center justify-center">
              <img 
                src={logoImg} 
                alt="Pearl Trinity Logo" 
                className="w-full h-full object-contain mix-blend-screen bg-transparent scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-[2px] rounded-lg four-color-animated-border shadow-md">
                <span className="px-2.5 py-0.5 rounded-[6px] bg-slate-950 text-white font-extrabold text-base sm:text-lg tracking-tight block">
                  PEARL TRINITY
                </span>
              </div>
              <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 bg-emerald-950/90 text-[#00FF87] border border-emerald-700/60 rounded-lg">
                SDN. BHD.
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium mt-1">Digital Solutions & Software Development</p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-7">
          <button 
            onClick={() => handleNavClick('solutions')}
            className="text-sm font-medium text-slate-300 hover:text-[#9D00FF] transition-colors cursor-pointer"
          >
            Solutions
          </button>
          <button 
            onClick={() => handleNavClick('estimator')}
            className="text-sm font-medium text-slate-300 hover:text-[#9D00FF] transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#9D00FF] animate-pulse" />
            <span>AI Estimator</span>
          </button>
          <button 
            onClick={() => handleNavClick('approach')}
            className="text-sm font-medium text-slate-300 hover:text-[#9D00FF] transition-colors cursor-pointer"
          >
            Our Approach
          </button>
          <button 
            onClick={() => handleNavClick('why-us')}
            className="text-sm font-medium text-slate-300 hover:text-[#9D00FF] transition-colors cursor-pointer"
          >
            Why Choose Us
          </button>
          <button 
            onClick={() => handleNavClick('industries')}
            className="text-sm font-medium text-slate-300 hover:text-[#9D00FF] transition-colors cursor-pointer"
          >
            Industries
          </button>
          <button 
            onClick={() => handleNavClick('contact')}
            className="text-sm font-medium text-slate-300 hover:text-[#00FF87] transition-colors cursor-pointer flex items-center space-x-1"
          >
            <span>Contact</span>
          </button>
        </nav>

        {/* Action CTAs */}
        <div className="hidden lg:flex items-center space-x-3">
          <a
            href="https://wa.me/60123456789?text=Hello%20Pearl%20Trinity!%20I%20would%20like%20to%20inquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-emerald-950/90 text-emerald-400 border border-emerald-700/60 hover:bg-emerald-900/80 hover:border-emerald-500 transition-all text-sm font-semibold cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp</span>
          </a>

          <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-[10px] bg-slate-950 hover:bg-slate-900 text-white transition-all space-x-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#00FF87]" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-[10px] bg-slate-900 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in fade-in duration-200">
          <button
            onClick={() => handleNavClick('solutions')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-[#9D00FF] hover:bg-slate-900 rounded-lg"
          >
            Solutions
          </button>
          <button
            onClick={() => handleNavClick('estimator')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-[#9D00FF] hover:bg-slate-900 rounded-lg flex items-center justify-between"
          >
            <span>AI Estimator</span>
            <Sparkles className="w-4 h-4 text-[#9D00FF]" />
          </button>
          <button
            onClick={() => handleNavClick('approach')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-[#9D00FF] hover:bg-slate-900 rounded-lg"
          >
            Our Approach
          </button>
          <button
            onClick={() => handleNavClick('why-us')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-[#9D00FF] hover:bg-slate-900 rounded-lg"
          >
            Why Choose Us
          </button>
          <button
            onClick={() => handleNavClick('industries')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-[#9D00FF] hover:bg-slate-900 rounded-lg"
          >
            Industries
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-[#00FF87] hover:bg-slate-900 rounded-lg"
          >
            Contact
          </button>
          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 bg-gradient-to-r from-[#2400FF] to-[#9D00FF] text-white font-medium rounded-xl text-center shadow-lg shadow-[#2400FF]/20 flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

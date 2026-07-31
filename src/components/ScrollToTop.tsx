import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        id="scroll-to-top-btn"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="p-[2px] rounded-full four-color-animated-border shadow-xl shadow-[#00FF87]/20 hover:scale-110 group focus:outline-none cursor-pointer transition-transform duration-300"
      >
        <div className="p-3.5 rounded-full bg-slate-900 text-[#00FF87] hover:bg-slate-800 transition-colors flex items-center justify-center">
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </div>
        <span className="sr-only">Back to Top</span>
      </button>
    </div>
  );
};

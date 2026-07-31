import React from 'react';
import { Search, Compass, Code, Rocket } from 'lucide-react';
import { THEME_STYLES, ThemeColor } from '../utils/themeUtils';

export const ApproachSection: React.FC = () => {
  const steps: {
    step: string;
    title: string;
    desc: string;
    icon: (color: ThemeColor) => React.ReactNode;
    themeColor: ThemeColor;
    image: string;
  }[] = [
    {
      step: '01',
      title: 'Discover',
      desc: 'Understanding your business objectives, operational workflows, and technology needs through deep consultative analysis.',
      icon: (color) => <Search className={`w-6 h-6 ${THEME_STYLES[color].icon}`} />,
      themeColor: 'green',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80'
    },
    {
      step: '02',
      title: 'Design',
      desc: 'Creating user-focused, intuitive wireframes, system architecture blueprints, and scalable solution strategies.',
      icon: (color) => <Compass className={`w-6 h-6 ${THEME_STYLES[color].icon}`} />,
      themeColor: 'red',
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80'
    },
    {
      step: '03',
      title: 'Develop',
      desc: 'Building secure, high-performance digital solutions with modern agile engineering standards and rigorous testing.',
      icon: (color) => <Code className={`w-6 h-6 ${THEME_STYLES[color].icon}`} />,
      themeColor: 'pink',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80'
    },
    {
      step: '04',
      title: 'Deliver',
      desc: 'Launching robust solutions with comprehensive team training, continuous cloud monitoring, and measurable business value.',
      icon: (color) => <Rocket className={`w-6 h-6 ${THEME_STYLES[color].icon}`} />,
      themeColor: 'brown',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <section id="approach" className="py-24 bg-slate-900/50 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#2400FF]/15 border border-[#9D00FF]/40 text-[#9D00FF] text-xs font-semibold tracking-wide uppercase">
            <span>Our Approach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            From Idea To Digital Success
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            A structured, transparent, and results-driven methodology designed to eliminate risk and maximize ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, idx) => {
            const theme = THEME_STYLES[item.themeColor];
            return (
              <div
                key={idx}
                className={`relative rounded-2xl bg-slate-900/90 border-2 ${theme.border} ${theme.shadow} ${theme.bgGradient} p-6 transition-all duration-300 group shadow-lg overflow-hidden flex flex-col justify-between`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />

                <div>
                  <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg mb-6 group-hover:scale-[1.02] transition-transform">
                    <div className="relative h-36 rounded-[10px] overflow-hidden bg-slate-950">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-[#2400FF]/25 to-blue-900/10 pointer-events-none" />
                      <span className={`absolute top-2 right-2 text-xs font-black font-mono px-2 py-0.5 rounded border ${theme.badge}`}>
                        STEP {item.step}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                      {item.icon(item.themeColor)}
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold text-white mb-2 ${theme.titleHover} transition-colors`}>
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

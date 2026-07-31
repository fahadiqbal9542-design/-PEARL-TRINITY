import React from 'react';
import { INDUSTRIES } from '../data/solutionsData';
import { THEME_STYLES, ThemeColor } from '../utils/themeUtils';
import { Laptop, Landmark, HeartPulse, ShoppingBag, Briefcase, Truck, Rocket } from 'lucide-react';
import floatingRobotImg from '../assets/images/robot_floating_left_1785420488131.jpg';

export const IndustriesSection: React.FC = () => {
  const getIcon = (name: string, themeColor: ThemeColor = 'green') => {
    const iconClass = `w-6 h-6 ${THEME_STYLES[themeColor].icon}`;
    switch (name) {
      case 'Laptop': return <Laptop className={iconClass} />;
      case 'Landmark': return <Landmark className={iconClass} />;
      case 'HeartPulse': return <HeartPulse className={iconClass} />;
      case 'ShoppingBag': return <ShoppingBag className={iconClass} />;
      case 'Briefcase': return <Briefcase className={iconClass} />;
      case 'Truck': return <Truck className={iconClass} />;
      case 'Rocket': return <Rocket className={iconClass} />;
      default: return <Laptop className={iconClass} />;
    }
  };

  return (
    <section id="industries" className="py-24 bg-slate-900/50 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <span>Industries We Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tailored Solutions Across Sectors
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            We deliver domain-specific technology expertise that complies with regulatory frameworks and addresses unique industry challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, idx) => {
            const color: ThemeColor = ind.themeColor || 'green';
            const theme = THEME_STYLES[color];

            return (
              <div
                key={idx}
                className={`relative rounded-2xl bg-slate-900/90 border-2 ${theme.border} ${theme.shadow} ${theme.bgGradient} p-6 transition-all duration-300 group overflow-hidden flex flex-col justify-between`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />

                <div>
                  {ind.image && (
                    <div className="relative mb-5 group-hover:scale-[1.01] transition-transform">
                      <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg">
                        <div className="grid grid-cols-2 gap-2 h-36 rounded-[10px] overflow-hidden bg-slate-950 p-1">
                          {/* Image 1 */}
                          <div className="relative h-full rounded-lg overflow-hidden border border-slate-800">
                            <img 
                              src={ind.image} 
                              alt={`${ind.name} 1`} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                          </div>

                          {/* Image 2 (Secondary Cyber/Robot Image) */}
                          <div className="relative h-full rounded-lg overflow-hidden border border-[#00FF87]/40">
                            <img 
                              src={ind.secondaryImage || ind.image} 
                              alt={`${ind.name} 2`} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Floating Left AI Robot Mascot moving Up and Down */}
                      <div className="absolute top-2 left-2 z-20 animate-float-up-down flex items-center space-x-1.5 bg-slate-950/95 border border-[#00FF87] rounded-full p-1 pl-1 pr-2.5 shadow-lg shadow-[#00FF87]/40">
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-emerald-400 shrink-0 bg-slate-900">
                          <img 
                            src={floatingRobotImg} 
                            alt="Floating Robot Avatar" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 tracking-wider">
                          AI TECH
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                      {getIcon(ind.iconName, color)}
                    </div>
                    <h3 className={`text-base font-bold text-white ${theme.titleHover} transition-colors`}>
                      {ind.name}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {ind.description}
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

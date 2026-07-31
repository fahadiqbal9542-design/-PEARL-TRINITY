import React from 'react';
import { WHY_CHOOSE_US } from '../data/solutionsData';
import { THEME_STYLES, ThemeColor } from '../utils/themeUtils';
import { Layers, Zap, TrendingUp, Lock, Users, CheckCircle2, Bot } from 'lucide-react';
import floatingRobotImg from '../assets/images/robot_floating_left_1785420488131.jpg';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (iconStr: string, themeColor: ThemeColor = 'green') => {
    const iconClass = `w-6 h-6 ${THEME_STYLES[themeColor].icon}`;
    switch (iconStr) {
      case 'Layers': return <Layers className={iconClass} />;
      case 'Zap': return <Zap className={iconClass} />;
      case 'TrendingUp': return <TrendingUp className={iconClass} />;
      case 'Lock': return <Lock className={iconClass} />;
      case 'Users': return <Users className={iconClass} />;
      default: return <CheckCircle2 className={iconClass} />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
              <span>Why Choose Pearl Trinity</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Technology Solutions Designed Around Your Business
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              We combine deep engineering rigor with commercial awareness to build sustainable technological assets that drive operational excellence and long-term growth.
            </p>
            <div className="p-[2px] rounded-2xl four-color-animated-border shadow-xl hover:scale-[1.02] transition-transform duration-300">
              <div className="p-5 rounded-[14px] bg-slate-900 space-y-3">
                <div className="text-[#00FF87] font-bold text-sm">PEARL TRINITY SDN. BHD.</div>
                <p className="text-xs text-slate-300">
                  Company Registration No.: <span className="font-mono text-white font-bold">202501046299 (1647707-X)</span>
                </p>
                <p className="text-xs text-slate-300">
                  Registered in Malaysia as a premier software development & digital transformation partner.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const color: ThemeColor = (item as { themeColor?: ThemeColor }).themeColor || 'green';
              const theme = THEME_STYLES[color];

              return (
                <div
                  key={idx}
                  className={`relative rounded-2xl bg-slate-900/90 border-2 ${theme.border} ${theme.shadow} ${theme.bgGradient} p-6 transition-all duration-300 group overflow-hidden flex flex-col justify-between`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.accentBar}`} />

                  <div>
                    {item.image && (
                      <div className="relative mb-4 group-hover:scale-[1.01] transition-transform">
                        <div className="p-[2px] rounded-xl four-color-animated-border shadow-lg">
                          <div className="grid grid-cols-2 gap-2 h-36 rounded-[10px] overflow-hidden bg-slate-950 p-1">
                            {/* Image 1 */}
                            <div className="relative h-full rounded-lg overflow-hidden border border-slate-800">
                              <img 
                                src={item.image} 
                                alt={`${item.title} 1`} 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                            </div>

                            {/* Image 2 (Secondary Tech Image) */}
                            <div className="relative h-full rounded-lg overflow-hidden border border-[#00FF87]/40">
                              <img 
                                src={(item as any).secondaryImage || item.image} 
                                alt={`${item.title} 2`} 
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
                              alt="Floating Left Robot" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 tracking-wider uppercase">
                            AI BOT
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      {getIcon(item.icon, color)}
                    </div>

                    <h3 className={`text-base font-bold text-white mb-2 ${theme.titleHover} transition-colors`}>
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

      </div>
    </section>
  );
};

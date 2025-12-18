import React from 'react';
import { NODE_CONFIGS } from '../constants';

const Navigation: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Navigation height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-3 snap-x">
          <div className="flex-shrink-0 mr-4 border-r border-slate-200 pr-4 hidden md:flex items-center">
             <span className="text-xs font-black text-slate-400 uppercase tracking-widest">快速導覽</span>
          </div>
          
          <div className="flex gap-2 min-w-max pb-1">
            {NODE_CONFIGS.map((config) => {
              const Icon = config.icon;
              const colorClasses: Record<string, string> = {
                emerald: 'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200',
                blue: 'hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200',
                amber: 'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200',
                purple: 'hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200',
                rose: 'hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200',
              };

              return (
                <button
                  key={config.id}
                  onClick={() => scrollToSection(config.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-xl 
                    text-base font-bold text-slate-600 
                    bg-white border border-slate-200 
                    transition-all duration-200 shadow-sm
                    snap-start whitespace-nowrap
                    ${colorClasses[config.color]}
                  `}
                >
                  <Icon size={18} />
                  <span>{config.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
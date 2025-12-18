import React from 'react';
import { NodeConfiguration } from '../types';
import SettingCard from './SettingCard';

interface NodeSectionProps {
  config: NodeConfiguration;
}

const colorMap: Record<string, string> = {
  emerald: 'border-emerald-500 text-emerald-600 bg-emerald-50/50',
  blue: 'border-blue-500 text-blue-600 bg-blue-50/50',
  amber: 'border-amber-500 text-amber-600 bg-amber-50/50',
  purple: 'border-purple-500 text-purple-600 bg-purple-50/50',
  rose: 'border-rose-500 text-rose-600 bg-rose-50/50',
};

const iconBgMap: Record<string, string> = {
  emerald: 'bg-emerald-100 text-emerald-600',
  blue: 'bg-blue-100 text-blue-600',
  amber: 'bg-amber-100 text-amber-600',
  purple: 'bg-purple-100 text-purple-600',
  rose: 'bg-rose-100 text-rose-600',
};

const NodeSection: React.FC<NodeSectionProps> = ({ config }) => {
  const Icon = config.icon;
  
  return (
    <section id={config.id} className="scroll-mt-32 mb-16">
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden transition-all hover:shadow-2xl hover:shadow-slate-300/40">
        {/* Header */}
        <div className={`p-8 sm:p-10 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-6 ${colorMap[config.color].replace('border-', 'border-l-8 ')}`}>
          <div className={`p-5 rounded-2xl flex-shrink-0 w-fit ${iconBgMap[config.color]}`}>
            <Icon size={36} strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">{config.title}</h2>
              <span className="text-sm font-bold px-3 py-1 bg-slate-800 text-white rounded-lg shadow-sm">
                韌體 {config.firmware}
              </span>
            </div>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">{config.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 sm:p-10 bg-gradient-to-b from-white to-slate-50/30">
           {/* Settings List */}
           <div className="space-y-6">
            {config.settings.map((setting, idx) => (
              <SettingCard 
                key={idx} 
                {...setting} 
                accentColor={config.color}
              />
            ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default NodeSection;
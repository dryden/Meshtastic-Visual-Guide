import React from 'react';

interface SettingCardProps {
  label: string;
  value: string;
  subValue?: string;
  description?: string;
  accentColor: string;
}

const SettingCard: React.FC<SettingCardProps> = ({ label, value, subValue, description, accentColor }) => {
  const borderColorMap: Record<string, string> = {
    emerald: 'border-emerald-400',
    blue: 'border-blue-400',
    amber: 'border-amber-400',
    purple: 'border-purple-400',
    rose: 'border-rose-400',
  };

  return (
    <div className={`mb-10 last:mb-0 border-l-4 pl-6 py-1 ${borderColorMap[accentColor] || 'border-slate-400'}`}>
      <div className="flex flex-col gap-3 mb-4">
        <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">
          {label}
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono font-black text-3xl text-slate-900 drop-shadow-sm">
            {value}
          </span>
          {subValue && (
            <span className="text-base font-bold px-3 py-1 bg-slate-200/50 text-slate-700 rounded-lg border border-slate-200">
              {subValue}
            </span>
          )}
        </div>
      </div>
      
      {description && (
        <div className="text-slate-600 text-lg leading-relaxed bg-white/60 p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="mr-2 opacity-70 italic text-xl">“</span> 
          {description}
          <span className="ml-1 opacity-70 italic text-xl">”</span>
        </div>
      )}
    </div>
  );
};

export default SettingCard;
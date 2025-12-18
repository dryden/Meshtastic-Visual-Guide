import React from 'react';
import { Radio, HeartHandshake, Image as ImageIcon } from 'lucide-react';
import { NODE_CONFIGS, INTRO_TITLE, INTRO_DESC } from './constants';
import { NodeType } from './types';
import NodeSection from './components/NodeSection';

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Adjusting offset since the sticky navigation bar is removed.
      // 40px provides a nice breathing room from the top of the viewport.
      const offset = 40;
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

  // Hotspot coordinates based on the image content
  const hotspots = [
    { id: NodeType.HIGH_ALTITUDE, top: '23.1%', left: '29.3%', label: '高海拔轉發節點' },
    { id: NodeType.HOME, top: '45.3%', left: '70%', label: '個人轉發節點' },
    { id: NodeType.DEAD_SPOT, top: '80.9%', left: '31%', label: '收訊死角轉發' },
    { id: NodeType.MOBILE, top: '80.5%', left: '58.9%', label: '移動節點' },
    { id: NodeType.HANDHELD, top: '68.1%', left: '84.5%', label: '終端節點' },
  ];

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Section */}
      <header className="bg-slate-950 text-white pt-24 pb-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/30 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-5 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl mb-10 shadow-2xl shadow-emerald-500/40 transform -rotate-3">
            <Radio size={56} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-7xl font-black mb-10 tracking-tighter leading-none">
            {INTRO_TITLE}
          </h1>
          <div className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed whitespace-pre-line font-medium">
            {INTRO_DESC}
          </div>
        </div>
      </header>

      {/* Interactive Illustration Section */}
      <div className="max-w-5xl mx-auto px-4 -mt-12 relative z-20 mb-12">
        <div className="bg-white p-3 rounded-[2.5rem] shadow-2xl shadow-slate-400/30 border border-slate-200 overflow-hidden ring-8 ring-white/50 backdrop-blur-sm">
          <div className="relative group cursor-crosshair">
            <img
              src="/meshtastic_role.png"
              alt="Meshtastic 節點佈署示意圖"
              className="w-full h-auto rounded-[2rem] shadow-inner"
            />

            {/* Interactive Hotspots */}
            {hotspots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => scrollToSection(spot.id)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group/spot transition-all duration-300"
                style={{ top: spot.top, left: spot.left }}
                aria-label={`跳至 ${spot.label}`}
              >
                {/* Pulsing indicator */}
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"></span>
                <span className="relative flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center">
                  <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-emerald-500 border-2 border-white shadow-lg group-hover/spot:scale-150 transition-transform"></span>
                </span>

                {/* Tooltip */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-slate-900/90 text-white text-xs sm:text-sm font-bold rounded-lg opacity-0 group-hover/spot:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-sm pointer-events-none shadow-xl border border-white/10">
                  {spot.label}
                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900/90"></span>
                </span>
              </button>
            ))}

            {/* Hint overlay */}
            <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold px-3 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              點擊圖中節點即可快速跳轉
            </div>
          </div>

          <div className="px-6 py-5 bg-slate-50/80 border-t border-slate-100 flex items-center gap-3 text-slate-500 text-base font-bold">
            <div className="p-2 bg-slate-200 rounded-lg">
              <ImageIcon size={20} className="text-slate-600" />
            </div>
            <span>佈署示意圖：點擊圖中節點可查看詳細設置</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="space-y-20">
          {NODE_CONFIGS.map((config) => (
            <NodeSection key={config.id} config={config} />
          ))}
        </div>

        {/* Footer / Community */}
        <div className="mt-32 text-center border-t border-slate-200 pt-20">
          <div className="inline-flex items-center gap-4 text-slate-400 mb-8 px-6 py-2 bg-white rounded-full border border-slate-100 shadow-sm">
            <HeartHandshake size={28} className="text-rose-400" />
            <span className="text-lg font-black uppercase tracking-widest">Community Driven</span>
          </div>
          <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-2xl mx-auto">
            為了更好的 Meshtastic 網路環境，請大家共同遵守設置準則。<br />
            <span className="text-slate-800 font-bold">災難通訊備援，從日常維護開始。</span>
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;

import React from 'react';

const MobileMode: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-8 tracking-tighter">MOBILE ADAPTATION</h2>
      
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <section>
            <h3 className="text-xl font-bold mb-4 uppercase text-amber-500">Optimized Control HUD</h3>
            <p className="text-zinc-400 text-sm mb-4">
              The "Precision Wheel" allows for complex tactical maneuvers with single-thumb gestures. 
              Auto-lean mechanics activate when standing near corners to reduce button clutter.
            </p>
            <ul className="space-y-3">
              <li className="flex gap-3 text-xs text-zinc-300">
                <span className="text-amber-600">✓</span> 3D Touch for aiming/firing sensitivity.
              </li>
              <li className="flex gap-3 text-xs text-zinc-300">
                <span className="text-amber-600">✓</span> Gyroscope aiming for long-range precision.
              </li>
              <li className="flex gap-3 text-xs text-zinc-300">
                <span className="text-amber-600">✓</span> Customizable HUD presets for left-handed players.
              </li>
            </ul>
          </section>

          <section className="bg-zinc-900 p-6 rounded border border-zinc-800">
            <h4 className="text-sm font-bold uppercase mb-4">Visual Scalability</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-zinc-950 rounded">
                <div className="text-amber-500 font-bold text-lg">60 FPS</div>
                <p className="text-[10px] text-zinc-500">Target on mid-range devices</p>
              </div>
              <div className="text-center p-3 bg-zinc-950 rounded">
                <div className="text-amber-500 font-bold text-lg">Baked GI</div>
                <p className="text-[10px] text-zinc-500">High-end lighting on mobile</p>
              </div>
            </div>
          </section>
        </div>

        <div className="relative group">
          <div className="mx-auto w-[280px] h-[580px] bg-zinc-800 rounded-[3rem] border-8 border-zinc-900 shadow-2xl relative overflow-hidden">
             {/* Mock Mobile Screen */}
             <div className="absolute inset-0 bg-zinc-950 p-4">
                <div className="h-full w-full rounded-2xl bg-zinc-900 overflow-hidden relative border border-zinc-800">
                   <img src="https://picsum.photos/seed/mobile/300/600" className="w-full h-full object-cover opacity-40 grayscale" />
                   {/* HUD Elements */}
                   <div className="absolute top-4 left-4 flex gap-2">
                     <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px]">🗺️</div>
                     <div className="px-2 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center text-[8px] font-bold">SECURE B</div>
                   </div>
                   <div className="absolute bottom-8 right-8 w-16 h-16 rounded-full border-4 border-amber-600/50 flex items-center justify-center">
                     <div className="w-10 h-10 bg-amber-600 rounded-full opacity-50"></div>
                   </div>
                   <div className="absolute bottom-8 left-8 w-16 h-16 rounded-full border-4 border-zinc-700 flex items-center justify-center">
                     <div className="w-8 h-8 bg-zinc-700 rounded-full opacity-50"></div>
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="w-2 h-2 bg-red-500/50 rounded-full"></div>
                   </div>
                </div>
             </div>
             {/* Notch */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-900 rounded-b-2xl"></div>
          </div>
          <p className="text-center mt-6 text-xs text-zinc-500 italic uppercase">Iron Resolve Mobile Concept HUD</p>
        </div>
      </div>
    </div>
  );
};

export default MobileMode;

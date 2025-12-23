
import React from 'react';
import { WEAPONS } from '../constants';
import { useLang } from '../App';

const Gameplay: React.FC = () => {
  const { t } = useLang();

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-8 tracking-tighter uppercase">{t.gameplay.title}</h2>
      
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h3 className="text-xl font-bold mb-4 border-l-4 border-amber-600 pl-4 uppercase">{t.gameplay.gunplay}</h3>
            <p className="text-zinc-400 mb-6">{t.gameplay.gunplayDesc}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-4 border border-zinc-800 rounded">
                <h4 className="text-amber-500 text-sm font-bold mb-2 uppercase">Sway</h4>
                <p className="text-xs text-zinc-400">{t.gameplay.sway}</p>
              </div>
              <div className="bg-zinc-900 p-4 border border-zinc-800 rounded">
                <h4 className="text-amber-500 text-sm font-bold mb-2 uppercase">UI</h4>
                <p className="text-xs text-zinc-400">{t.gameplay.ui}</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4 border-l-4 border-amber-600 pl-4 uppercase">{t.gameplay.spiritual.title}</h3>
            <div className="bg-amber-950/20 p-6 rounded-xl border border-amber-900/40 relative overflow-hidden space-y-4">
               <div className="absolute top-0 right-0 p-4 opacity-10"><span className="text-6xl">✨</span></div>
               <p className="text-zinc-300 italic text-sm">{t.gameplay.spiritual.desc}</p>
               <div className="grid sm:grid-cols-2 gap-6">
                 <div>
                    <h4 className="text-amber-500 font-bold text-xs uppercase mb-2">Ancestral Arts</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">{t.gameplay.spiritual.grigris}</p>
                 </div>
                 <div>
                    <h4 className="text-amber-500 font-bold text-xs uppercase mb-2">Sacred Faith</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">{t.gameplay.spiritual.prayers}</p>
                 </div>
               </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4 border-l-4 border-amber-600 pl-4 uppercase">{t.gameplay.trauma}</h3>
            <div className="bg-zinc-900 p-6 rounded-xl border border-red-900/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10"><span className="text-6xl">🩸</span></div>
               <p className="text-zinc-300 mb-4 italic">{t.gameplay.traumaQuote}</p>
               <ul className="space-y-4">
                 <li className="flex justify-between border-b border-zinc-800 pb-2">
                   <span className="text-sm font-bold">Leg</span>
                   <span className="text-xs text-zinc-500">{t.gameplay.wounds.leg}</span>
                 </li>
                 <li className="flex justify-between border-b border-zinc-800 pb-2">
                   <span className="text-sm font-bold">Arm</span>
                   <span className="text-xs text-zinc-500">{t.gameplay.wounds.arm}</span>
                 </li>
                 <li className="flex justify-between border-b border-zinc-800 pb-2">
                   <span className="text-sm font-bold">Shock</span>
                   <span className="text-xs text-zinc-500">{t.gameplay.wounds.shock}</span>
                 </li>
               </ul>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <h3 className="text-sm font-bold text-zinc-500 uppercase">Arsenal & Artifacts</h3>
          {WEAPONS.map((w, idx) => (
            <div key={idx} className={`p-4 bg-zinc-900 border ${w.type.includes('Traditional') ? 'border-amber-600/30 shadow-[0_0_10px_rgba(217,119,6,0.1)]' : 'border-zinc-800'} rounded hover:border-amber-900 transition-colors`}>
              <div className="flex justify-between items-start mb-2">
                <h4 className={`font-military ${w.type.includes('Traditional') ? 'text-amber-400' : 'text-amber-600'}`}>{w.name}</h4>
                <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-400 uppercase">{w.type}</span>
              </div>
              <p className="text-xs text-zinc-500 mb-3">{w.description}</p>
              {w.origin && (
                <div className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">Origin: {w.origin}</div>
              )}
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
};

export default Gameplay;

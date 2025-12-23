
import React from 'react';
import { useLang } from '../App';

const Vision: React.FC = () => {
  const { t } = useLang();
  
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-12 border-b border-zinc-800 pb-8">
        <h2 className="text-5xl font-military text-zinc-100 mb-4 tracking-tighter uppercase">{t.sidebar.title}: Echoes of the Front</h2>
        <p className="text-xl text-zinc-400 leading-relaxed italic">
          {t.vision.quote}
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <section>
          <h3 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">{t.vision.coreTitle}</h3>
          <p className="text-zinc-300 leading-relaxed mb-4">{t.vision.coreDesc1}</p>
          <p className="text-zinc-300 leading-relaxed">{t.vision.coreDesc2}</p>
        </section>
        <section className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">{t.vision.goalsTitle}</h3>
          <ul className="space-y-3 text-sm">
            {t.vision.goals.map((goal: string, idx: number) => (
              <li key={idx} className="flex gap-3">
                <span className="text-amber-600">●</span>
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mb-16 bg-zinc-900/40 p-8 rounded-2xl border border-zinc-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10 flex gap-4">
          <span className="text-4xl grayscale">📶</span>
          <span className="text-4xl grayscale">☁️</span>
        </div>
        <h3 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">{t.vision.connectivity.title}</h3>
        <p className="text-zinc-300 leading-relaxed max-w-2xl">
          {t.vision.connectivity.desc}
        </p>
        <div className="mt-6 flex gap-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
            <span className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Offline Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
            <span className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Online Synced</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Campaign", desc: t.vision.modes.camp, img: "https://picsum.photos/seed/camp/400/250" },
          { title: "Tactical Multiplayer", desc: t.vision.modes.multi, img: "https://picsum.photos/seed/multi/400/250" },
          { title: "Survival", desc: t.vision.modes.surv, img: "https://picsum.photos/seed/surv/400/250" }
        ].map((mode, idx) => (
          <div key={idx} className="relative group overflow-hidden rounded-lg">
            <img src={mode.img} className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-4 flex flex-col justify-end">
              <h4 className="font-military text-lg text-amber-500">{mode.title}</h4>
              <p className="text-xs text-zinc-300">{mode.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vision;

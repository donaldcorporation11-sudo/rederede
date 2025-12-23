
import React, { useState, useEffect } from 'react';

const Trailer: React.FC = () => {
  const [frame, setFrame] = useState(0);

  const script = [
    { time: "0:00", text: "BLACK SCREEN. Sound of heavy breathing and wind.", img: "https://picsum.photos/seed/tr1/800/400" },
    { time: "0:10", text: "FLASH: A muddy boot steps into a puddle. Slow-mo.", img: "https://picsum.photos/seed/tr2/800/400" },
    { time: "0:25", text: "INTENSE COMBAT: The 'Green Hell' jungle. Chaos, muzzle flashes.", img: "https://picsum.photos/seed/tr3/800/400" },
    { time: "0:40", text: "SILENCE: A soldier stares at a family photo in the snow.", img: "https://picsum.photos/seed/tr4/800/400" },
    { time: "0:55", text: "TITLE REVEAL: GNAROU REKE. ECHOES OF THE FRONT.", img: "https://picsum.photos/seed/tr5/800/400" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((prev) => (prev + 1) % script.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [script.length]);

  return (
    <div className="animate-in fade-in duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-8 tracking-tighter uppercase">60-Second Reveal Storyboard</h2>
      
      <div className="relative aspect-video bg-black rounded-2xl overflow-hidden mb-12 border-4 border-zinc-900 group">
        <img 
          src={script[frame].img} 
          className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-60" 
        />
        <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-black via-black/20 to-transparent">
          <span className="font-military text-amber-500 mb-2">{script[frame].time}</span>
          <p className="text-2xl font-bold italic text-white max-w-2xl leading-tight">
            "{script[frame].text}"
          </p>
        </div>

        {/* Playback Progress */}
        <div className="absolute bottom-0 left-0 h-1 bg-amber-600 transition-all duration-[4000ms] ease-linear" style={{ width: `${((frame + 1) / script.length) * 100}%` }}></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <h3 className="text-lg font-bold uppercase text-amber-500 mb-4">Director's Notes</h3>
          <p className="text-sm text-zinc-400 mb-4">
            The trailer focuses on the "In-Between" moments of war. 
            We start with isolation and end with the crushing scale of a multi-front conflict.
          </p>
          <div className="p-4 bg-zinc-900 rounded border border-zinc-800 text-[10px] text-zinc-500 space-y-1">
            <p>CAMERA: Handheld, shaky-cam during action, static during drama.</p>
            <p>SOUND: Sub-bass impacts, orchestral crescendo at 0:45.</p>
          </div>
        </div>
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <h3 className="text-sm font-bold uppercase mb-4 tracking-widest">Monetization: Ethical Stance</h3>
          <ul className="space-y-3 text-xs text-zinc-500">
            <li className="flex gap-2">
              <span className="text-green-600">✔</span>
              <span>NO Loot Boxes or Pay-to-Win mechanics.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-green-600">✔</span>
              <span>Seasonal Cosmetics (Authentic uniforms only).</span>
            </li>
            <li className="flex gap-2">
              <span className="text-green-600">✔</span>
              <span>Expansion Packs for new theaters (Pacific, Africa).</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center">
        <button className="px-8 py-3 bg-amber-600 text-black font-bold rounded-sm uppercase tracking-tighter hover:bg-amber-500 transition-colors">
          Download Full PDF GDD
        </button>
      </div>
    </div>
  );
};

export default Trailer;

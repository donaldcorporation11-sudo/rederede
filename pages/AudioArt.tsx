
import React from 'react';

const AudioArt: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-8 tracking-tighter">AESTHETICS OF WAR</h2>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <section>
          <h3 className="text-xl font-bold mb-6 uppercase text-amber-500">Visual Identity</h3>
          <div className="space-y-6">
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
              <h4 className="text-sm font-bold uppercase mb-2">Cinematic Color Palette</h4>
              <div className="flex gap-2 h-12 mb-4">
                <div className="flex-1 bg-zinc-800 border border-zinc-700"></div>
                <div className="flex-1 bg-slate-900 border border-zinc-700"></div>
                <div className="flex-1 bg-stone-800 border border-zinc-700"></div>
                <div className="flex-1 bg-amber-900/30 border border-amber-700/50"></div>
              </div>
              <p className="text-xs text-zinc-500">Desaturated tones, heavy vignette, and film grain simulate 1940s newsreel footage with modern clarity.</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase">Dynamic Atmosphere</h4>
              <p className="text-sm text-zinc-400">Volumetric smoke that lingers after explosions. Dust particles that catch light through bullet holes in walls.</p>
              <p className="text-sm text-zinc-400">High-fidelity animations: hands shake when reloading under fire; characters wipe mud from goggles during rain.</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-6 uppercase text-amber-500">Sonic Landscape</h3>
          <div className="bg-zinc-900 p-8 rounded-2xl border-2 border-zinc-800 relative">
            <div className="mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center animate-pulse">🔊</div>
              <p className="text-sm font-bold">Spatial 3D Audio Engine</p>
            </div>
            
            <ul className="space-y-6">
              <li>
                <h5 className="text-xs font-bold uppercase mb-1">Authentic Recordings</h5>
                <p className="text-xs text-zinc-500">Every weapon recorded in open fields and urban corridors for realistic reverb tails.</p>
              </li>
              <li>
                <h5 className="text-xs font-bold uppercase mb-1">Impact Physics</h5>
                <p className="text-xs text-zinc-500">Bullet 'whizz' and 'crack' sounds vary based on distance and material impact.</p>
              </li>
              <li>
                <h5 className="text-xs font-bold uppercase mb-1">Orchestral Score</h5>
                <p className="text-xs text-zinc-500">Solemn brass and heavy percussion. Music dynamically fades out during intense firefights to focus on the sounds of combat.</p>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <div className="mt-16 p-12 bg-zinc-900 border border-zinc-800 rounded-3xl text-center">
        <h4 className="text-2xl font-military text-amber-500 mb-4 uppercase">"The Silence is louder than the noise."</h4>
        <p className="text-zinc-500 italic max-w-xl mx-auto">
          We use silence as a narrative tool—the ringing in ears after an explosion, the quiet drip of water in a bunker—to emphasize the isolation of the soldier.
        </p>
      </div>
    </div>
  );
};

export default AudioArt;

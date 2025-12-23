
import React from 'react';

const ArtificialIntelligence: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-8 tracking-tighter">ADAPTIVE AI: The Strategy Engine</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        <section className="space-y-6">
          <h3 className="text-xl font-bold uppercase text-amber-500">Behavioral Tree</h3>
          <p className="text-zinc-400">
            Our AI doesn't just shoot. It communicates and adapts based on the "Morale Meter" and squad proximity.
          </p>
          
          <div className="space-y-4">
            {[
              { state: "Suppressed", response: "Drops prone, blind fires over cover, calls for backup." },
              { state: "Outflanked", response: "Abandons position to relocate, uses smoke grenades to retreat." },
              { state: "Dominating", response: "Advances in leapfrog patterns (one covers, one moves)." },
              { state: "Wounded", response: "Drag themselves to cover, significantly less accurate." }
            ].map((node, i) => (
              <div key={i} className="flex gap-4 items-start bg-zinc-900 p-4 border-l-2 border-amber-600">
                <div className="font-military text-zinc-500">0{i+1}</div>
                <div>
                  <h4 className="font-bold text-sm uppercase">{node.state}</h4>
                  <p className="text-xs text-zinc-500">{node.response}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 flex flex-col justify-center">
          <h3 className="text-lg font-bold mb-4 uppercase text-center tracking-widest">Tactical Logic Map</h3>
          <div className="border-2 border-dashed border-zinc-800 p-6 rounded-lg text-center relative">
            <div className="mb-4 text-xs font-bold text-amber-600">[COMMANDER AI]</div>
            <div className="flex flex-col gap-3 items-center">
              <div className="p-2 border border-zinc-700 rounded bg-zinc-950 text-[10px] w-full">Assess Player Distance</div>
              <div className="h-4 w-px bg-zinc-700"></div>
              <div className="p-2 border border-zinc-700 rounded bg-zinc-950 text-[10px] w-full">Scan for Flank Vulnerabilities</div>
              <div className="h-4 w-px bg-zinc-700"></div>
              <div className="flex gap-4 w-full">
                <div className="flex-1 p-2 border border-green-900 bg-green-900/10 text-[10px] rounded">LOW THREAT: Aggressive Push</div>
                <div className="flex-1 p-2 border border-red-900 bg-red-900/10 text-[10px] rounded">HIGH THREAT: Defensive Dig-in</div>
              </div>
            </div>
            <div className="mt-8 text-[10px] text-zinc-500 italic">
              AI voices change based on stress: whispering when sneaking, screaming when losing a squadmate.
            </div>
          </div>
        </section>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-800 pt-12">
        <div>
          <h4 className="font-bold text-amber-500 mb-4 uppercase">Enemy Awareness</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li>• Visual Detection: Sight cones affected by darkness and foliage.</li>
            <li>• Sound Detection: Sensitive to running, reloads, and grenade clinks.</li>
            <li>• Investigation: Enemies will check "last known position."</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-amber-500 mb-4 uppercase">Squad Morale</h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Eliminating an enemy officer causes the remaining squad to lose coordination. 
            They may panic-fire or attempt to surrender if cornered with no ammo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArtificialIntelligence;


import React from 'react';
import { useLang } from '../App';

const Characters: React.FC = () => {
  const { t } = useLang();

  const characterList = [
    { key: 'olympio', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    { key: 'toure', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
    { key: 'muammar', img: 'https://images.unsplash.com/photo-1484517186945-df8151a1a871?q=80&w=400&auto=format&fit=crop' }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-4 tracking-tighter uppercase">{t.characters.title}</h2>
      <p className="text-zinc-400 mb-12 max-w-2xl">{t.characters.subtitle}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {characterList.map((char) => {
          const data = t.characters[char.key];
          return (
            <div key={char.key} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden group hover:border-amber-600/50 transition-all">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={char.img} 
                  alt={data.name} 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-[10px] bg-amber-600 text-black font-bold px-2 py-0.5 rounded uppercase">{data.role}</span>
                  <h3 className="text-xl font-military text-white mt-1 uppercase">{data.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs text-zinc-400 leading-relaxed italic">
                  {data.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 p-8 border-t border-zinc-800 bg-zinc-900/30 rounded-2xl">
        <h4 className="text-sm font-bold text-amber-500 uppercase mb-4 tracking-widest">Narrative Integration</h4>
        <p className="text-sm text-zinc-400 leading-relaxed">
          These figures appear as key non-playable characters (NPCs) or serve as the thematic backbone of specific missions. Their presence reinforces the global scale of the conflict, highlighting how local leaders and legendary legacies shaped the struggle across Africa and the Mediterranean.
        </p>
      </div>
    </div>
  );
};

export default Characters;


import React from 'react';
import { MAPS } from '../constants';
import { useLang } from '../App';

const LevelDesign: React.FC = () => {
  const { t } = useLang();

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-military text-zinc-100 mb-8 tracking-tighter uppercase">{t.levels.title}</h2>
      
      <p className="text-zinc-400 mb-12 max-w-2xl">
        {t.levels.desc}
      </p>

      <div className="space-y-16">
        {MAPS.map((map, idx) => {
          // Access localized data using the key stored in map.title
          const locData = t.levels.locations[map.title];
          
          return (
            <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}>
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group">
                  <img 
                    src={map.imageUrl} 
                    alt={locData?.title || map.title} 
                    className="w-full h-[300px] object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <span className="bg-amber-600 text-black text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-tighter">
                      {locData?.front || map.front}
                    </span>
                    <h3 className="text-2xl font-military text-white mt-1 uppercase">{locData?.title || map.title}</h3>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-amber-500 font-bold uppercase text-xs">
                  <span>🌍 Front:</span>
                  <span className="text-zinc-100">{locData?.front || map.front}</span>
                </div>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {locData?.desc || map.description}
                </p>
                
                <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase mb-3 tracking-widest">{t.levels.tactical}</h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {map.tacticalPoints.map((point, pIdx) => (
                      <li key={pIdx} className="text-xs flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                        <span className="text-zinc-300">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-20 p-8 border-t border-zinc-800">
        <h3 className="text-xl font-bold mb-6 text-center uppercase tracking-widest">{t.levels.interaction}</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {t.levels.interDesc.map((desc: string, i: number) => {
            const [title, content] = desc.split(': ');
            return (
              <div key={i} className="text-center">
                <h5 className="text-amber-500 font-bold mb-2 uppercase text-sm">{title}</h5>
                <p className="text-xs text-zinc-500">{content}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default LevelDesign;

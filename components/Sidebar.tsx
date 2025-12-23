
import React, { useState, useEffect } from 'react';
import { GameSection, Language } from '../types';
import { useLang } from '../App';

interface SidebarProps {
  activeSection: GameSection;
  onSectionChange: (section: GameSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const { language, setLanguage, t } = useLang();
  const [isOfflineReady, setIsOfflineReady] = useState(false);
  
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => setIsOfflineReady(true));
    }
  }, []);

  const menuItems = [
    { id: GameSection.VISION, label: t.sidebar.sections.VISION, icon: "⚔️" },
    { id: GameSection.GAMEPLAY, label: t.sidebar.sections.GAMEPLAY, icon: "🎯" },
    { id: GameSection.LEVELS, label: t.sidebar.sections.LEVELS, icon: "🗺️" },
    { id: GameSection.CHARACTERS, label: t.sidebar.sections.CHARACTERS, icon: "👥" },
    { id: GameSection.AI, label: t.sidebar.sections.AI, icon: "🧠" },
    { id: GameSection.AUDIO_ART, label: t.sidebar.sections.AUDIO_ART, icon: "🎨" },
    { id: GameSection.MOBILE, label: t.sidebar.sections.MOBILE, icon: "📱" },
    { id: GameSection.TRAILER, label: t.sidebar.sections.TRAILER, icon: "🎬" },
    { id: GameSection.AUTH, label: t.sidebar.sections.AUTH, icon: "🎖️" },
  ];

  const langs: Language[] = ['EN', 'FR', 'RU', 'DE'];

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-64 bg-zinc-900 border-r border-zinc-800 p-6 hidden lg:flex flex-col gap-8 z-30">
      <div className="mb-4">
        <h1 className="font-military text-2xl text-amber-500 uppercase tracking-tighter">{t.sidebar.title}</h1>
        <p className="text-xs text-zinc-500 font-medium">{t.sidebar.subtitle}</p>
        
        {isOfflineReady && (
          <div className="mt-3 flex items-center gap-2 bg-green-950/30 border border-green-900/50 px-2 py-1 rounded">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[9px] font-bold text-green-500 uppercase tracking-widest">
              {language === 'FR' ? 'Mode APK Activé' : 'Offline Ready'}
            </span>
          </div>
        )}
      </div>
      
      <div className="flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-left ${
              activeSection === item.id 
                ? 'bg-zinc-800 text-amber-500 border-l-4 border-amber-600' 
                : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-bold text-xs uppercase tracking-wide">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto border-t border-zinc-800 pt-6 space-y-4">
        <div className="flex justify-between items-center px-1">
          {langs.map(l => (
            <button
              key={l}
              onClick={() => setLanguage(l)}
              className={`text-[10px] font-bold w-8 h-8 rounded border flex items-center justify-center transition-all ${
                language === l 
                ? 'border-amber-600 bg-amber-600/20 text-amber-500' 
                : 'border-zinc-800 text-zinc-600 hover:border-zinc-600'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-900 flex items-center justify-center text-amber-400 font-military">GD</div>
          <div>
            <p className="text-xs font-bold uppercase">{t.sidebar.role}</p>
            <p className="text-[10px] text-zinc-500 italic">{t.sidebar.project}</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;

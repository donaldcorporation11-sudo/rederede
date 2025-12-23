
import React, { useState, createContext, useContext } from 'react';
import { GameSection, Language } from './types';
import Sidebar from './components/Sidebar';
import Vision from './pages/Vision';
import Gameplay from './pages/Gameplay';
import LevelDesign from './pages/LevelDesign';
import Characters from './pages/Characters';
import ArtificialIntelligence from './pages/ArtificialIntelligence';
import Trailer from './pages/Trailer';
import AudioArt from './pages/AudioArt';
import MobileMode from './pages/MobileMode';
import Auth from './pages/Auth';
import { TRANSLATIONS } from './constants';

interface LangContextType {
  language: Language;
  t: any;
  setLanguage: (lang: Language) => void;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useLang must be used within LangProvider");
  return context;
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<GameSection>(GameSection.VISION);
  const [language, setLanguage] = useState<Language>('EN');

  const t = TRANSLATIONS[language];

  const renderContent = () => {
    switch (activeSection) {
      case GameSection.VISION: return <Vision />;
      case GameSection.GAMEPLAY: return <Gameplay />;
      case GameSection.LEVELS: return <LevelDesign />;
      case GameSection.CHARACTERS: return <Characters />;
      case GameSection.AI: return <ArtificialIntelligence />;
      case GameSection.AUDIO_ART: return <AudioArt />;
      case GameSection.MOBILE: return <MobileMode />;
      case GameSection.TRAILER: return <Trailer />;
      case GameSection.AUTH: return <Auth />;
      default: return <Vision />;
    }
  };

  return (
    <LangContext.Provider value={{ language, setLanguage, t }}>
      <div className="flex min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-900 selection:text-white">
        <div className="fixed inset-0 pointer-events-none grain z-50"></div>
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <main className="flex-1 overflow-y-auto relative z-10 lg:ml-64">
          <div className="max-w-5xl mx-auto px-6 py-12 lg:px-12">
            {renderContent()}
          </div>
        </main>
      </div>
    </LangContext.Provider>
  );
};

export default App;

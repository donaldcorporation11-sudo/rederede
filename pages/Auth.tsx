
import React, { useState } from 'react';
import { useLang } from '../App';

const Auth: React.FC = () => {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    faction: 'Allied Forces',
    region: 'West Africa'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="animate-in zoom-in-95 duration-500 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="bg-zinc-900 border-2 border-amber-600 p-8 rounded-xl max-w-md w-full shadow-[0_0_50px_rgba(217,119,6,0.1)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <span className="text-8xl">🎖️</span>
          </div>
          <h2 className="text-3xl font-military text-amber-500 mb-6 uppercase tracking-widest">{t.auth.form.idCard}</h2>
          
          <div className="flex gap-6 items-start text-left mb-8 border-t border-zinc-800 pt-8">
            <div className="w-24 h-24 bg-zinc-800 border border-zinc-700 flex items-center justify-center text-4xl grayscale">👤</div>
            <div className="space-y-2">
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest leading-none">Callsign</p>
              <p className="text-xl font-military uppercase">{formData.username}</p>
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest leading-none mt-4">Operational Sector</p>
              <p className="text-sm font-bold text-amber-600 uppercase">{formData.region}</p>
            </div>
          </div>

          <p className="text-zinc-400 text-sm mb-6 italic">"{t.auth.form.success}"</p>
          
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold uppercase text-xs tracking-widest transition-colors rounded"
          >
            Update Credentials
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-12 border-b border-zinc-800 pb-8">
        <h2 className="text-5xl font-military text-zinc-100 mb-4 tracking-tighter uppercase">{t.auth.title}</h2>
        <p className="text-xl text-zinc-400 leading-relaxed italic">
          {t.auth.subtitle}
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-16">
        <section>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t.auth.form.username}</label>
              <input 
                required
                type="text" 
                placeholder="e.g. VANGUARD_01"
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded focus:border-amber-600 outline-none transition-colors font-military text-amber-500 uppercase"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t.auth.form.email}</label>
              <input 
                required
                type="email" 
                placeholder="service@front.mil"
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded focus:border-amber-600 outline-none transition-colors"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t.auth.form.password}</label>
              <input 
                required
                type="password" 
                placeholder="••••••••"
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded focus:border-amber-600 outline-none transition-colors"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t.auth.form.faction}</label>
                <select 
                  className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded focus:border-amber-600 outline-none transition-colors text-xs font-bold appearance-none"
                  value={formData.faction}
                  onChange={(e) => setFormData({...formData, faction: e.target.value})}
                >
                  <option>Allied Forces</option>
                  <option>Local Resistance</option>
                  <option>Desert Nomads</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t.auth.form.region}</label>
                <select 
                  className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded focus:border-amber-600 outline-none transition-colors text-xs font-bold appearance-none"
                  value={formData.region}
                  onChange={(e) => setFormData({...formData, region: e.target.value})}
                >
                  <option>West Africa</option>
                  <option>Eastern Front</option>
                  <option>Western Europe</option>
                  <option>Pacific Rim</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-black font-bold uppercase tracking-widest transition-all rounded-sm shadow-lg active:scale-[0.98]"
            >
              {t.auth.form.submit}
            </button>
          </form>
        </section>

        <section className="hidden lg:block">
          <div className="sticky top-12 p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl relative overflow-hidden">
            <h3 className="text-xl font-bold mb-6 uppercase border-l-4 border-amber-600 pl-4">Digital Military Dossier</h3>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
              Enlisting in the online front allows you to sync your <span className="text-amber-500 font-bold">Spiritual Resolve</span> progress across all devices. 
              Earn regional honors, unlock unique Grigris, and lead your squad through historical conflicts.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-zinc-950 p-4 rounded border border-zinc-800/50">
                <span className="text-2xl">🌍</span>
                <div>
                  <h4 className="text-xs font-bold uppercase">Cross-Front Sync</h4>
                  <p className="text-[10px] text-zinc-500">Play offline on mobile, sync results on PC.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-zinc-950 p-4 rounded border border-zinc-800/50">
                <span className="text-2xl">🤝</span>
                <div>
                  <h4 className="text-xs font-bold uppercase">Squad Logistics</h4>
                  <p className="text-[10px] text-zinc-500">Coordinate distance-based matches with distance allies.</p>
                </div>
              </div>
            </div>
            <div className="mt-8 text-[9px] text-zinc-600 uppercase font-bold tracking-[0.2em] text-center border-t border-zinc-800 pt-8">
              Property of Project Vanguard - Allied High Command
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Auth;

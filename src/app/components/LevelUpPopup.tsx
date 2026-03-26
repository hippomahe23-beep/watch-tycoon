import { useState, useEffect } from "react";

interface LevelUpPopupProps {
  level: number;
  title: string;
  onDismiss: () => void;
}

export function LevelUpPopup({ level, title, onDismiss }: LevelUpPopupProps) {
  const [show, setShow] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
    
    // Generate confetti particles
    const p = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: 50 + (Math.random() - 0.5) * 60,
      delay: Math.random() * 0.8,
      duration: 1.5 + Math.random() * 1.5,
      color: ['#f59e0b', '#ef4444', '#3b82f6', '#22c55e', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 6)],
      size: 4 + Math.random() * 8,
    }));
    setParticles(p);
  }, []);

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onDismiss} />
      
      {/* Confetti */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-sm"
            style={{
              left: `${p.x}%`,
              top: '-5%',
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animation: `confettiFall ${p.duration}s ease-in ${p.delay}s forwards`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}
      </div>

      <div 
        className="relative z-10 max-w-md w-full transition-all duration-700"
        style={{ 
          opacity: show ? 1 : 0, 
          transform: show ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.8)' 
        }}
      >
        <div className="bg-gradient-to-b from-amber-900/80 to-slate-900 border-2 border-amber-400 rounded-2xl p-8 shadow-2xl shadow-amber-500/20 text-center">
          <div className="text-7xl mb-4 animate-bounce" style={{ animationDuration: '1s' }}>
            🎉
          </div>
          
          <h2 className="text-4xl font-bold text-amber-400 mb-2">
            Niveau {level} !
          </h2>
          
          <p className="text-2xl text-white font-bold mb-2">
            {title}
          </p>
          
          <p className="text-slate-300 mb-6">
            De nouveaux composants et améliorations sont maintenant disponibles !
          </p>

          <div className="bg-slate-800/80 rounded-xl p-4 mb-6">
            <p className="text-sm text-slate-400 mb-2">Nouveaux déblocages possibles :</p>
            <div className="flex flex-wrap gap-2 justify-center text-xs">
              {level >= 3 && level < 5 && <span className="bg-blue-900/50 border border-blue-600 px-2 py-1 rounded">🔧 Brossé Satiné</span>}
              {level >= 5 && level < 8 && <span className="bg-purple-900/50 border border-purple-600 px-2 py-1 rounded">⬢ Boîtier Coussin</span>}
              {level >= 8 && level < 12 && <span className="bg-green-900/50 border border-green-600 px-2 py-1 rounded">⚙️ Automatique</span>}
              {level >= 12 && level < 16 && <span className="bg-amber-900/50 border border-amber-600 px-2 py-1 rounded">🔄 Auto Côtes de Genève</span>}
              {level >= 16 && level < 20 && <span className="bg-red-900/50 border border-red-600 px-2 py-1 rounded">⏱️ Chronographe</span>}
              {level >= 20 && level < 25 && <span className="bg-yellow-900/50 border border-yellow-600 px-2 py-1 rounded">✨ Or Jaune 18K</span>}
              {level >= 25 && level < 30 && <span className="bg-pink-900/50 border border-pink-600 px-2 py-1 rounded">📅 Quantième Perpétuel</span>}
              {level >= 30 && <span className="bg-indigo-900/50 border border-indigo-600 px-2 py-1 rounded">🌀 Tourbillon</span>}
              <span className="bg-slate-700 border border-slate-600 px-2 py-1 rounded">+ bien d'autres...</span>
            </div>
          </div>
          
          <button
            onClick={onDismiss}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl font-bold text-white text-lg hover:from-amber-600 hover:to-orange-700 transition-all"
          >
            Continuer 🚀
          </button>
        </div>
      </div>

      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

import { useState, useEffect } from "react";

interface EventPopupProps {
  event: {
    name: string;
    icon: string;
    desc: string;
    year: number;
    color?: string;
    effects?: any;
  };
  onDismiss: () => void;
}

export function EventPopup({ event, onDismiss }: EventPopupProps) {
  const [show, setShow] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
    setTimeout(() => setShowDetails(true), 800);
  }, []);

  const effects = event.effects || {};
  const effectsList: string[] = [];
  
  if (effects.militaryDemand) effectsList.push(`⚔️ Demande militaire ×${effects.militaryDemand}`);
  if (effects.chronoDemand) effectsList.push(`⏱️ Demande chronographes ×${effects.chronoDemand}`);
  if (effects.quartzDemand) effectsList.push(`⚡ Demande quartz ×${effects.quartzDemand}`);
  if (effects.mecaDemand && effects.mecaDemand < 1) effectsList.push(`⚙️ Demande mécanique ×${effects.mecaDemand} (baisse)`);
  if (effects.mecaDemand && effects.mecaDemand > 1) effectsList.push(`⚙️ Demande mécanique ×${effects.mecaDemand}`);
  if (effects.goldDemand) effectsList.push(`✨ Demande or ×${effects.goldDemand}`);
  if (effects.luxuryBonus) effectsList.push(`💎 Luxe +${Math.round(effects.luxuryBonus * 100)}%`);
  if (effects.marketingBonus) effectsList.push(`📢 Marketing +${Math.round(effects.marketingBonus * 100)}%`);
  if (effects.salesBonus) effectsList.push(`📈 Ventes +${Math.round(effects.salesBonus * 100)}%`);
  if (effects.prestigeBonus) effectsList.push(`👑 Prestige +${Math.round(effects.prestigeBonus * 100)}%`);
  if (effects.demandReduction) effectsList.push(`📉 Demande -${Math.round(effects.demandReduction * 100)}%`);
  if (effects.costIncrease) effectsList.push(`💸 Coûts +${Math.round(effects.costIncrease * 100)}%`);
  if (effects.budgetDemand && effects.budgetDemand < 1) effectsList.push(`📉 Entrée de gamme menacée`);
  if (effects.relaunchBonus) effectsList.push(`🔄 Relances ×${effects.relaunchBonus}`);
  if (effects.onlineBonus) effectsList.push(`💻 E-commerce +${Math.round(effects.onlineBonus * 100)}%`);

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-500"
        style={{ opacity: show ? 1 : 0 }}
      />
      
      <div 
        className="relative z-10 max-w-lg w-full transition-all duration-700"
        style={{ 
          opacity: show ? 1 : 0, 
          transform: show ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)' 
        }}
      >
        {/* Top decoration */}
        <div className="text-center mb-4">
          <div className="inline-block text-8xl animate-bounce" style={{ animationDuration: '2s' }}>
            {event.icon}
          </div>
        </div>
        
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-amber-500/60 rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/10">
          {/* Header bar */}
          <div className="bg-gradient-to-r from-amber-600/80 to-orange-600/80 px-6 py-3 text-center">
            <p className="text-amber-100 text-sm font-bold tracking-wider uppercase">📅 Événement Historique</p>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <h2 className="text-3xl font-bold text-center text-white mb-1">
              {event.name}
            </h2>
            <p className="text-center text-amber-400 font-bold text-lg mb-4">
              — {event.year} —
            </p>
            
            <p className="text-slate-300 text-center leading-relaxed mb-6 text-lg">
              {event.desc}
            </p>
            
            {/* Effects */}
            {showDetails && effectsList.length > 0 && (
              <div className="bg-slate-700/50 rounded-xl p-4 mb-6 animate-fade-in-up">
                <h3 className="text-sm font-bold text-slate-400 mb-3 text-center uppercase tracking-wider">
                  Effets sur votre entreprise
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {effectsList.map((eff, i) => (
                    <div key={i} className="bg-slate-800/80 rounded-lg px-3 py-2 text-sm text-center text-slate-200">
                      {eff}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <button
              onClick={onDismiss}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl font-bold text-white text-lg hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg"
            >
              Compris, je m'adapte !
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

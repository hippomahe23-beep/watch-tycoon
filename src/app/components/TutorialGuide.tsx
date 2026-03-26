import { useState, useEffect } from "react";

interface TutorialStep {
  id: string;
  title: string;
  message: string;
  emoji: string;
  highlight?: string; // Screen to highlight
  action?: string; // Button text
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: "welcome",
    title: "Bienvenue, futur horloger !",
    message: "Je suis Marcel, votre conseiller horloger. Je vais vous guider dans la création de votre empire ! Vous commencez en 1950 avec 10 000€ et un rêve...",
    emoji: "👴",
    action: "Enchanté Marcel !"
  },
  {
    id: "bureau",
    title: "Votre Bureau",
    message: "Voici votre bureau, le centre de commande. Vous y verrez vos projets en cours, vos ventes, et les notifications importantes. Au fur et à mesure de vos succès, le bureau évoluera !",
    emoji: "🏢",
    highlight: "bureau",
    action: "Compris !"
  },
  {
    id: "atelier",
    title: "L'Atelier",
    message: "C'est ici que la magie opère ! Vous choisirez le mouvement, le boîtier, le cadran, le bracelet... Chaque composant a un coût, une qualité et un prestige. L'art est de trouver le bon équilibre.",
    emoji: "⚙️",
    highlight: "atelier",
    action: "J'ai hâte !"
  },
  {
    id: "production",
    title: "3 Phases de Production",
    message: "Chaque montre passe par 3 étapes : 🎨 Conception → 🏭 Fabrication → 🧪 Bêta-Test. Les bêta-testeurs noteront votre montre. Une bonne note = plus de ventes !",
    emoji: "📋",
    action: "Logique !"
  },
  {
    id: "time",
    title: "Le Temps Passe",
    message: "Le jeu avance jour par jour. Utilisez les boutons de vitesse : 🐌 Lent, ▶️ Normal, ⚡ Rapide, ou ⏸️ Pause. L'année compte ! En 1970, le quartz révolutionnera tout...",
    emoji: "⏰",
    action: "Noté !"
  },
  {
    id: "money",
    title: "L'Argent",
    message: "Attention aux dépenses ! Salaires mensuels, impôts (5% au-dessus de 50 000€), coûts de production... Surveillez votre capital. Les montres se vendent jour après jour, l'argent rentre progressivement.",
    emoji: "💰",
    action: "Je serai prudent !"
  },
  {
    id: "marketing",
    title: "Marketing & Fans",
    message: "Les fans sont essentiels ! Plus vous avez de fans, plus vos montres se vendent. Lancez des campagnes marketing, créez des montres de qualité, et surtout : innovez ! Les produits répétitifs perdent des fans.",
    emoji: "⭐",
    action: "Ok, je diversifie !"
  },
  {
    id: "missions",
    title: "Missions & Défis",
    message: "Complétez des missions pour gagner des récompenses : argent, XP, fans, points de développement. C'est un bon guide pour progresser dans le jeu !",
    emoji: "🏆",
    action: "Je relève le défi !"
  },
  {
    id: "tip",
    title: "Mon Premier Conseil",
    message: "Commencez simple : un mouvement mécanique, un boîtier en acier, un bracelet en cuir. Fixez un prix raisonnable (2.5× le coût). Vendez, gagnez de l'XP, et montez en niveau pour débloquer de meilleurs composants !",
    emoji: "💡",
    action: "C'est parti ! 🚀"
  },
];

interface TutorialGuideProps {
  onComplete: () => void;
  companyName: string;
}

export function TutorialGuide({ onComplete, companyName }: TutorialGuideProps) {
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [displayedText, setDisplayedText] = useState("");
  const [showAction, setShowAction] = useState(false);

  const currentStep = TUTORIAL_STEPS[step];

  // Typewriter effect
  useEffect(() => {
    setIsTyping(true);
    setDisplayedText("");
    setShowAction(false);
    
    const text = currentStep.message;
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
        setTimeout(() => setShowAction(true), 300);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [step]);

  function nextStep() {
    if (step < TUTORIAL_STEPS.length - 1) {
      setStep(s => s + 1);
    } else {
      onComplete();
    }
  }

  function skipAll() {
    onComplete();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 pointer-events-none">
      {/* Dark overlay */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" />
      
      {/* Character + Dialog */}
      <div className="relative z-10 w-full max-w-2xl mb-8 pointer-events-auto">
        {/* Progress bar */}
        <div className="flex gap-1 mb-3 px-4">
          {TUTORIAL_STEPS.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-300 ${i <= step ? 'bg-amber-400' : 'bg-slate-600'}`} />
          ))}
        </div>
        
        <div className="flex items-end gap-4">
          {/* Character */}
          <div className="flex-shrink-0 relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 border-4 border-amber-500 flex items-center justify-center shadow-2xl shadow-amber-500/20 animate-bounce" style={{ animationDuration: '3s' }}>
              <span className="text-5xl">{currentStep.emoji}</span>
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-xs font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
              Marcel
            </div>
          </div>

          {/* Dialog box */}
          <div className="flex-1 bg-slate-800/95 border-2 border-amber-500/50 rounded-2xl rounded-bl-sm p-5 shadow-2xl shadow-black/40 relative">
            {/* Triangle pointer */}
            <div className="absolute -left-3 bottom-4 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-amber-500/50" />
            
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-amber-400">{currentStep.title}</h3>
              <button
                onClick={skipAll}
                className="text-slate-500 hover:text-slate-300 text-xs px-2 py-1 rounded hover:bg-slate-700 transition-all"
              >
                Passer le tuto ✕
              </button>
            </div>
            
            <p className="text-slate-200 leading-relaxed min-h-[60px]">
              {displayedText}
              {isTyping && <span className="animate-pulse text-amber-400">▌</span>}
            </p>

            {/* Action button */}
            <div className="flex justify-between items-center mt-4">
              <span className="text-xs text-slate-500">{step + 1} / {TUTORIAL_STEPS.length}</span>
              
              {showAction && (
                <button
                  onClick={nextStep}
                  className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg font-bold text-white hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-amber-500/25 animate-fade-in-up"
                >
                  {currentStep.action}
                </button>
              )}
              
              {!showAction && !isTyping && (
                <button
                  onClick={() => { setDisplayedText(currentStep.message); setIsTyping(false); setShowAction(true); }}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Afficher tout
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Mini guide helper - popup tips during gameplay
interface GuideTipProps {
  message: string;
  emoji?: string;
  onDismiss: () => void;
}

export function GuideTip({ message, emoji = "💡", onDismiss }: GuideTipProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-fade-in-up">
      <div className="bg-slate-800/95 border border-amber-500/40 rounded-xl p-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">{emoji}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-slate-200">{message}</p>
            <button onClick={onDismiss} className="text-xs text-amber-400 mt-2 hover:text-amber-300">
              Merci Marcel ! ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

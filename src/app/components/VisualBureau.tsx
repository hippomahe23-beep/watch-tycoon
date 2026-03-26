interface VisualBureauProps {
  owned: string[];
  companyName: string;
  money: number;
  employees: any[];
  playerLevel: number;
}

export function VisualBureau({ owned, companyName, money, employees, playerLevel }: VisualBureauProps) {
  // Determine bureau tier
  const hasBureauLuxury = owned.includes("bureau_luxury");
  const hasBureauExec = owned.includes("bureau_exec");
  const hasBureauWood = owned.includes("bureau_wood");
  const hasPlante = owned.includes("plante");
  const hasTableau = owned.includes("tableau");
  const hasBibliotheque = owned.includes("bibliotheque");
  const hasCoffre = owned.includes("coffre");
  const hasAquarium = owned.includes("aquarium");
  
  // Workshop items
  const hasEtabli = owned.includes("etabli");
  const hasEtabli2 = owned.includes("etabli2");
  const hasLoupe = owned.includes("loupe");
  const hasOutils = owned.includes("outils");
  const hasTour = owned.includes("tour");
  const hasLaser = owned.includes("laser");
  const hasCNC = owned.includes("cnc") || owned.includes("cnc_mini");
  const hasRobot = owned.includes("robot");

  // Bureau tier for background
  let bgGradient = "from-slate-800 to-slate-900"; // Basic
  let floorColor = "#3d3d4a";
  let wallColor = "#2a2a35";
  let deskColor = "#5a5a6a";
  let windowGlow = "#1e293b";
  
  if (hasBureauLuxury) {
    bgGradient = "from-amber-900/30 via-slate-800 to-slate-900";
    floorColor = "#4a3828";
    wallColor = "#2a2018";
    deskColor = "#6b4423";
    windowGlow = "#f59e0b22";
  } else if (hasBureauExec) {
    bgGradient = "from-blue-900/20 via-slate-800 to-slate-900";
    floorColor = "#383848";
    wallColor = "#252535";
    deskColor = "#4a4a5a";
    windowGlow = "#3b82f622";
  } else if (hasBureauWood) {
    bgGradient = "from-amber-900/15 via-slate-800 to-slate-900";
    floorColor = "#443830";
    wallColor = "#2e2520";
    deskColor = "#6b5038";
    windowGlow = "#92400e22";
  }

  return (
    <div className={`relative w-full rounded-xl overflow-hidden bg-gradient-to-b ${bgGradient} border border-slate-700/50`} style={{ height: '280px' }}>
      <svg viewBox="0 0 800 280" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={floorColor} />
            <stop offset="100%" stopColor="#1a1a22" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={wallColor} />
            <stop offset="100%" stopColor={floorColor} />
          </linearGradient>
          <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={deskColor} />
            <stop offset="30%" stopColor={deskColor} />
            <stop offset="100%" stopColor="#1a1a22" />
          </linearGradient>
          <linearGradient id="windowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="60%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Wall */}
        <rect x="0" y="0" width="800" height="180" fill="url(#wallGrad)" />
        
        {/* Floor */}
        <rect x="0" y="180" width="800" height="100" fill="url(#floorGrad)" />
        <line x1="0" y1="180" x2="800" y2="180" stroke="#ffffff10" strokeWidth="1" />
        
        {/* Window */}
        <rect x="300" y="20" width="200" height="120" rx="3" fill="url(#windowGrad)" stroke="#4a5568" strokeWidth="3" />
        <line x1="400" y1="20" x2="400" y2="140" stroke="#4a5568" strokeWidth="2" />
        <line x1="300" y1="80" x2="500" y2="80" stroke="#4a5568" strokeWidth="2" />
        {/* Stars in window */}
        <circle cx="340" cy="45" r="1.5" fill="#fbbf24" opacity="0.7" />
        <circle cx="380" cy="60" r="1" fill="#fbbf24" opacity="0.5" />
        <circle cx="430" cy="35" r="1.5" fill="#fbbf24" opacity="0.8" />
        <circle cx="460" cy="55" r="1" fill="#fbbf24" opacity="0.6" />
        <circle cx="350" cy="100" r="1" fill="#fbbf24" opacity="0.4" />
        {/* City silhouette */}
        <rect x="310" y="105" width="20" height="35" fill="#0f172a" opacity="0.8" />
        <rect x="335" y="95" width="25" height="45" fill="#0f172a" opacity="0.8" />
        <rect x="365" y="100" width="15" height="40" fill="#0f172a" opacity="0.8" />
        <rect x="410" y="90" width="30" height="50" fill="#0f172a" opacity="0.8" />
        <rect x="445" y="105" width="20" height="35" fill="#0f172a" opacity="0.8" />
        <rect x="470" y="98" width="18" height="42" fill="#0f172a" opacity="0.8" />
        {/* Window glow */}
        <rect x="300" y="20" width="200" height="120" rx="3" fill={windowGlow} />

        {/* ═══ DESK ═══ */}
        <rect x="200" y="165" width="400" height="12" rx="2" fill="url(#deskGrad)" stroke="#ffffff10" strokeWidth="1" />
        {/* Desk legs */}
        <rect x="220" y="177" width="8" height="60" fill={deskColor} opacity="0.8" />
        <rect x="572" y="177" width="8" height="60" fill={deskColor} opacity="0.8" />
        
        {/* Monitor */}
        <rect x="350" y="110" width="100" height="60" rx="4" fill="#1e1e2e" stroke="#4a5568" strokeWidth="2" />
        <rect x="355" y="115" width="90" height="46" rx="2" fill="#0a0a15" />
        {/* Screen content */}
        <rect x="360" y="120" width="30" height="4" rx="1" fill="#22c55e" opacity="0.6" />
        <rect x="360" y="128" width="50" height="3" rx="1" fill="#3b82f6" opacity="0.4" />
        <rect x="360" y="135" width="40" height="3" rx="1" fill="#8b5cf6" opacity="0.4" />
        <rect x="360" y="142" width="60" height="3" rx="1" fill="#f59e0b" opacity="0.4" />
        <rect x="360" y="149" width="35" height="3" rx="1" fill="#22c55e" opacity="0.4" />
        {/* Monitor stand */}
        <rect x="390" y="170" width="20" height="8" fill="#4a5568" />
        <rect x="380" y="175" width="40" height="3" rx="1" fill="#4a5568" />

        {/* Keyboard */}
        <rect x="355" y="170" width="25" height="8" rx="2" fill="#374151" />
        {/* Mouse */}
        <ellipse cx="480" cy="173" rx="8" ry="5" fill="#374151" />

        {/* Company name plate */}
        <rect x="540" y="125" width="100" height="30" rx="3" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" opacity="0.9" />
        <text x="590" y="144" textAnchor="middle" fill="#f59e0b" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
          {companyName.toUpperCase().slice(0, 15)}
        </text>

        {/* ═══ CHAIR ═══ */}
        <ellipse cx="400" cy="230" rx="35" ry="10" fill="#2d2d3d" />
        <rect x="375" y="200" width="50" height="35" rx="5" fill={hasBureauExec || hasBureauLuxury ? "#3d2810" : "#2d2d3d"} />
        <rect x="370" y="195" width="60" height="10" rx="8" fill={hasBureauExec || hasBureauLuxury ? "#4a3018" : "#2d2d3d"} />

        {/* ═══ UPGRADES VISUALS ═══ */}
        
        {/* Plante */}
        {hasPlante && (
          <g>
            <rect x="155" y="140" width="8" height="30" fill="#92400e" />
            <rect x="147" y="160" width="24" height="16" rx="3" fill="#6b3410" />
            <ellipse cx="159" cy="135" rx="18" ry="22" fill="#166534" />
            <ellipse cx="150" cy="130" rx="12" ry="16" fill="#15803d" />
            <ellipse cx="168" cy="132" rx="10" ry="14" fill="#14532d" />
          </g>
        )}
        
        {/* Plante 2 - droite */}
        {hasPlante && (
          <g>
            <rect x="650" y="155" width="6" height="20" fill="#92400e" />
            <rect x="643" y="168" width="20" height="12" rx="3" fill="#6b3410" />
            <ellipse cx="653" cy="150" rx="14" ry="18" fill="#15803d" />
            <ellipse cx="647" cy="146" rx="10" ry="12" fill="#166534" />
          </g>
        )}

        {/* Tableau */}
        {hasTableau && (
          <g>
            <rect x="120" y="30" width="80" height="55" rx="2" fill="#1a1a2e" stroke="#d4a520" strokeWidth="3" />
            <rect x="128" y="38" width="64" height="39" fill="#1e3a5f" />
            {/* Abstract painting */}
            <circle cx="155" cy="52" r="12" fill="#f59e0b" opacity="0.7" />
            <rect x="140" y="60" width="40" height="10" fill="#ef4444" opacity="0.5" />
            <circle cx="170" cy="48" r="8" fill="#3b82f6" opacity="0.6" />
          </g>
        )}
        
        {/* Second tableau si bureau exec+ */}
        {hasTableau && hasBureauExec && (
          <g>
            <rect x="600" y="35" width="70" height="50" rx="2" fill="#1a1a2e" stroke="#94a3b8" strokeWidth="2" />
            <rect x="606" y="41" width="58" height="38" fill="#0f172a" />
            <rect x="610" y="45" width="15" height="30" fill="#22c55e" opacity="0.4" />
            <rect x="628" y="55" width="15" height="20" fill="#3b82f6" opacity="0.4" />
            <rect x="646" y="48" width="15" height="27" fill="#f59e0b" opacity="0.4" />
          </g>
        )}

        {/* Bibliothèque */}
        {hasBibliotheque && (
          <g>
            <rect x="60" y="40" width="50" height="140" rx="3" fill="#3d2810" stroke="#2a1a08" strokeWidth="2" />
            {/* Shelves */}
            <rect x="62" y="70" width="46" height="3" fill="#2a1a08" />
            <rect x="62" y="105" width="46" height="3" fill="#2a1a08" />
            <rect x="62" y="140" width="46" height="3" fill="#2a1a08" />
            {/* Books */}
            <rect x="65" y="45" width="6" height="24" fill="#dc2626" />
            <rect x="73" y="48" width="5" height="21" fill="#2563eb" />
            <rect x="80" y="44" width="7" height="25" fill="#f59e0b" />
            <rect x="89" y="47" width="5" height="22" fill="#059669" />
            <rect x="96" y="45" width="6" height="24" fill="#8b5cf6" />
            <rect x="65" y="75" width="7" height="28" fill="#ea580c" />
            <rect x="74" y="78" width="5" height="25" fill="#0891b2" />
            <rect x="81" y="76" width="8" height="27" fill="#7c3aed" />
            <rect x="91" y="79" width="6" height="24" fill="#be123c" />
            <rect x="65" y="112" width="6" height="26" fill="#4338ca" />
            <rect x="73" y="110" width="7" height="28" fill="#b45309" />
            <rect x="82" y="113" width="5" height="25" fill="#166534" />
            <rect x="89" y="111" width="8" height="27" fill="#9f1239" />
          </g>
        )}

        {/* Coffre-Fort */}
        {hasCoffre && (
          <g>
            <rect x="700" y="145" width="45" height="40" rx="3" fill="#374151" stroke="#4b5563" strokeWidth="2" />
            <circle cx="722" cy="162" r="8" fill="none" stroke="#9ca3af" strokeWidth="2" />
            <circle cx="722" cy="162" r="3" fill="#6b7280" />
            <rect x="732" y="155" width="8" height="4" rx="1" fill="#9ca3af" />
            <text x="722" y="180" textAnchor="middle" fill="#6b7280" fontSize="6" fontWeight="bold">SAFE</text>
          </g>
        )}

        {/* Aquarium */}
        {hasAquarium && (
          <g>
            <rect x="680" y="50" width="80" height="55" rx="4" fill="#0c4a6e" stroke="#0ea5e9" strokeWidth="2" opacity="0.8" />
            <rect x="684" y="54" width="72" height="45" rx="2" fill="#082f49" opacity="0.9" />
            {/* Water */}
            <rect x="684" y="54" width="72" height="42" rx="2" fill="#0369a1" opacity="0.3" />
            {/* Fish */}
            <ellipse cx="710" cy="70" rx="6" ry="3" fill="#f97316">
              <animateTransform attributeName="transform" type="translate" values="0,0;15,3;30,0;15,-3;0,0" dur="6s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="735" cy="82" rx="5" ry="2.5" fill="#22d3ee">
              <animateTransform attributeName="transform" type="translate" values="0,0;-10,2;-20,0;-10,-2;0,0" dur="5s" repeatCount="indefinite" />
            </ellipse>
            {/* Bubbles */}
            <circle cx="720" cy="85" r="2" fill="#38bdf8" opacity="0.4">
              <animate attributeName="cy" values="90;55;90" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.1;0.4" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="730" cy="80" r="1.5" fill="#38bdf8" opacity="0.3">
              <animate attributeName="cy" values="88;52;88" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Sand */}
            <rect x="684" y="92" width="72" height="7" rx="1" fill="#92400e" opacity="0.5" />
            {/* Plant */}
            <path d="M700 96 Q705 80 698 70 Q692 80 700 96" fill="#15803d" opacity="0.6" />
            <path d="M740 96 Q745 82 738 72 Q732 82 740 96" fill="#166534" opacity="0.5" />
          </g>
        )}

        {/* ═══ WORKSHOP ITEMS (if player has workshop upgrades) ═══ */}
        
        {/* Établi tools on desk */}
        {hasEtabli && (
          <g>
            <rect x="215" y="155" width="25" height="12" rx="2" fill="#4a5568" />
            <line x1="220" y1="152" x2="220" y2="145" stroke="#9ca3af" strokeWidth="1.5" />
            <line x1="227" y1="153" x2="227" y2="147" stroke="#9ca3af" strokeWidth="1" />
            <line x1="234" y1="152" x2="234" y2="146" stroke="#f59e0b" strokeWidth="1.5" />
          </g>
        )}

        {/* Loupe on desk */}
        {hasLoupe && (
          <g>
            <circle cx="310" cy="158" r="10" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="310" cy="158" r="7" fill="#1e40af" opacity="0.2" />
            <line x1="317" y1="165" x2="325" y2="173" stroke="#94a3b8" strokeWidth="2" />
          </g>
        )}

        {/* Coffee mug */}
        <rect x="520" y="155" width="14" height="14" rx="2" fill="#7c2d12" />
        <rect x="532" y="158" width="6" height="8" rx="3" fill="none" stroke="#7c2d12" strokeWidth="2" />
        {/* Steam */}
        <path d="M524 152 Q526 146 524 140" fill="none" stroke="#ffffff20" strokeWidth="1">
          <animate attributeName="d" values="M524 152 Q526 146 524 140;M524 152 Q522 145 524 138;M524 152 Q526 146 524 140" dur="3s" repeatCount="indefinite" />
        </path>

        {/* Lamp */}
        <rect x="262" y="100" width="4" height="68" fill="#6b7280" />
        <path d="M248 100 L280 100 L272 85 L256 85 Z" fill="#f59e0b" opacity="0.8" />
        <ellipse cx="264" cy="105" rx="18" ry="5" fill="#fbbf24" opacity="0.15" />

        {/* Level badge */}
        {playerLevel >= 10 && (
          <g>
            <circle cx="560" cy="145" r="12" fill="#7c3aed" stroke="#a78bfa" strokeWidth="2" />
            <text x="560" y="149" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">{playerLevel}</text>
          </g>
        )}

        {/* Employees indicators */}
        {employees.length > 0 && (
          <g>
            {employees.slice(0, 4).map((_, i) => (
              <g key={i}>
                <circle cx={130 + i * 18} cy="220" r="7" fill="#334155" stroke="#64748b" strokeWidth="1" />
                <circle cx={130 + i * 18} cy="217" r="3" fill="#94a3b8" />
                <rect x={127 + i * 18} y="222" width="6" height="5" rx="1" fill="#94a3b8" />
              </g>
            ))}
            {employees.length > 4 && (
              <text x={130 + 4 * 18 + 8} y="224" fill="#64748b" fontSize="9">+{employees.length - 4}</text>
            )}
          </g>
        )}

        {/* Floor carpet if luxury */}
        {hasBureauLuxury && (
          <rect x="250" y="195" width="300" height="60" rx="3" fill="#7c2d12" opacity="0.2" stroke="#92400e" strokeWidth="1" strokeDasharray="4 2" />
        )}
      </svg>
      
      {/* Bureau tier label */}
      <div className="absolute top-2 right-2 text-xs bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full text-slate-400">
        {hasBureauLuxury ? '✨ Bureau de Luxe' : hasBureauExec ? '🏢 Bureau Executive' : hasBureauWood ? '🪵 Bureau en Bois' : '📦 Bureau Standard'}
      </div>
    </div>
  );
}

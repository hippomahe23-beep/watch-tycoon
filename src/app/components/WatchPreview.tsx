import { useState, useEffect, useRef } from "react";

interface WatchPreviewProps {
  caseColor: string;
  dialColor: string;
  handsType: string;
  braceletColor: string;
  dialText?: string;
  className?: string;
  caseShape?: string;
  caseMaterial?: string;
  caseFinish?: string;
  braceletType?: string;
  collectionStyle?: string;
  qualityScore?: number;
  prestigeScore?: number;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
}

// Material visual properties
const MATERIAL_VISUALS: Record<string, { gradient: string[]; shine: number; texture?: string }> = {
  plastique: { gradient: ["#7a7a8a", "#5a5a6a"], shine: 0.1 },
  resine: { gradient: ["#5a5a6a", "#4a4a5a"], shine: 0.15 },
  alu: { gradient: ["#b8c4d0", "#8a96a4"], shine: 0.4 },
  acier: { gradient: ["#b0bec5", "#78909c", "#cfd8dc"], shine: 0.7 },
  bronze: { gradient: ["#cd8032", "#a06020", "#daa060"], shine: 0.5 },
  titane: { gradient: ["#9e9e9e", "#757575", "#bdbdbd"], shine: 0.35 },
  ceramique: { gradient: ["#2a2a3e", "#1a1a2e", "#3a3a4e"], shine: 0.85 },
  or_jaune: { gradient: ["#ffd700", "#daa520", "#ffecb3"], shine: 0.95 },
  or_rose: { gradient: ["#e8a87c", "#c4845c", "#f0c8a8"], shine: 0.9 },
  platine: { gradient: ["#e8e8f0", "#c0c0d0", "#f0f0f8"], shine: 0.95 },
  meteorite: { gradient: ["#6a7080", "#505868", "#8a90a0"], shine: 0.6, texture: "meteorite" },
};

const FINISH_VISUALS: Record<string, { shineBoost: number; label: string }> = {
  standard: { shineBoost: 0, label: "" },
  poli: { shineBoost: 0.25, label: "Miroir" },
  brosse: { shineBoost: -0.1, label: "Brossé" },
  mixte: { shineBoost: 0.15, label: "Mixte" },
  cotes_geneve: { shineBoost: 0.3, label: "Genève" },
};

const BRACELET_VISUALS: Record<string, { color: string; texture: "leather" | "metal" | "rubber" | "fabric" }> = {
  gomme: { color: "#2d2d2d", texture: "rubber" },
  nylon: { color: "#4a5568", texture: "fabric" },
  silicone: { color: "#3b82f6", texture: "rubber" },
  cuir: { color: "#7c4a1e", texture: "leather" },
  cuir_cordovan: { color: "#5a1e0a", texture: "leather" },
  nato_premium: { color: "#334155", texture: "fabric" },
  acier_br: { color: "#94a3b8", texture: "metal" },
  mesh: { color: "#cbd5e1", texture: "metal" },
  cuir_croco: { color: "#3a1508", texture: "leather" },
  titane_br: { color: "#a1a1aa", texture: "metal" },
  caoutchouc: { color: "#111827", texture: "rubber" },
  or_br: { color: "#d4a520", texture: "metal" },
  platine_br: { color: "#c8c8d0", texture: "metal" },
};

const DIAL_COLORS: Record<string, string> = {
  noir: "#1a1a2e", blanc: "#f8f8f0", bleu: "#1e3a5f", vert: "#0d4b3c",
  gris: "#5a5a6e", champagne: "#e8d5b5", nacre: "#f5f0e8", meteorite: "#555a65",
  rouge: "#8b1a1a", bordeaux: "#4a0e0e", orange: "#9c4a12", turquoise: "#0e6e6e",
  rose: "#c06080", violet: "#5a2d82",
};

const STYLE_DIAL: Record<string, { indexStyle: string; dateWindow: boolean; subDials: number }> = {
  sport: { indexStyle: "bold", dateWindow: true, subDials: 1 },
  luxe: { indexStyle: "thin", dateWindow: false, subDials: 0 },
  vintage: { indexStyle: "arabic", dateWindow: false, subDials: 0 },
  modern: { indexStyle: "minimal", dateWindow: true, subDials: 0 },
  classic: { indexStyle: "roman", dateWindow: true, subDials: 0 },
  diver: { indexStyle: "bold", dateWindow: true, subDials: 0 },
};

export function WatchPreview({
  caseColor, dialColor, handsType, braceletColor, dialText, className = "",
  caseMaterial = "acier", caseFinish = "standard", braceletType = "cuir",
  collectionStyle = "classic", qualityScore = 20, prestigeScore = 10,
  animated = true, size = "md",
}: WatchPreviewProps) {
  const [time, setTime] = useState({ h: 10, m: 10, s: 30 });
  const [transitioning, setTransitioning] = useState(false);
  const prevMaterial = useRef(caseMaterial);

  useEffect(() => {
    if (!animated) return;
    const interval = setInterval(() => {
      const now = new Date();
      setTime({ h: now.getHours(), m: now.getMinutes(), s: now.getSeconds() });
    }, 1000);
    return () => clearInterval(interval);
  }, [animated]);

  // Transition animation on material change
  useEffect(() => {
    if (prevMaterial.current !== caseMaterial) {
      setTransitioning(true);
      setTimeout(() => setTransitioning(false), 300);
      prevMaterial.current = caseMaterial;
    }
  }, [caseMaterial, dialColor, braceletColor]);

  const mat = MATERIAL_VISUALS[caseMaterial] || MATERIAL_VISUALS.acier;
  const fin = FINISH_VISUALS[caseFinish] || FINISH_VISUALS.standard;
  const brac = BRACELET_VISUALS[braceletType] || BRACELET_VISUALS.cuir;
  const dColor = DIAL_COLORS[dialColor] || "#1a1a2e";
  const style = STYLE_DIAL[collectionStyle] || STYLE_DIAL.classic;

  const shine = Math.min(1, mat.shine + fin.shineBoost);
  const isDark = ["noir", "bleu", "vert", "bordeaux", "violet", "meteorite", "rouge"].includes(dialColor);
  const indexColor = isDark ? "#e8e0d0" : "#1a1a2e";
  const handColor = isDark ? "#f0ece4" : "#1a1a2e";

  const hourAngle = ((time.h % 12) / 12) * 360 + (time.m / 60) * 30 - 90;
  const minuteAngle = (time.m / 60) * 360 - 90;
  const secondAngle = (time.s / 60) * 360 - 90;

  const cx = 100, cy = 100, r = 42;
  const svgSizes = { sm: { w: 120, h: 156 }, md: { w: 180, h: 234 }, lg: { w: 260, h: 338 } };
  const { w: svgW, h: svgH } = svgSizes[size];

  // Quality tier for visual effects
  const tier = qualityScore > 100 ? "legendary" : qualityScore > 60 ? "premium" : qualityScore > 30 ? "mid" : "basic";

  return (
    <div className={`flex flex-col items-center ${className}`}
      style={{ transition: 'all 0.3s ease', opacity: transitioning ? 0.7 : 1, transform: transitioning ? 'scale(0.96)' : 'scale(1)' }}>
      <svg viewBox="0 0 200 260" width={svgW} height={svgH} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`cg_${caseMaterial}`} x1="0%" y1="0%" x2="100%" y2="100%">
            {mat.gradient.map((c, i) => (
              <stop key={i} offset={`${(i / (mat.gradient.length - 1)) * 100}%`} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id={`bg_${braceletType}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={brac.color} stopOpacity={0.95} />
            <stop offset="100%" stopColor={brac.color} stopOpacity={1} />
          </linearGradient>
          <radialGradient id="dg" cx="40%" cy="35%">
            <stop offset="0%" stopColor={dColor} stopOpacity={0.82} />
            <stop offset="100%" stopColor={dColor} />
          </radialGradient>
          {/* Quality-based glow */}
          {tier !== "basic" && (
            <filter id="qualityGlow">
              <feGaussianBlur stdDeviation={tier === "legendary" ? "6" : tier === "premium" ? "4" : "2"} result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          )}
          <filter id="caseShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.4" />
          </filter>
          {/* Meteorite texture */}
          {mat.texture === "meteorite" && (
            <pattern id="meteorPat" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect width="8" height="8" fill={mat.gradient[0]} />
              <line x1="0" y1="0" x2="4" y2="8" stroke={mat.gradient[2]} strokeWidth="0.5" opacity="0.4" />
              <line x1="4" y1="0" x2="8" y2="8" stroke={mat.gradient[1]} strokeWidth="0.3" opacity="0.3" />
            </pattern>
          )}
        </defs>

        {/* ═══ BRACELET TOP ═══ */}
        <g>
          {brac.texture === "metal" ? (
            <g>
              {[0,1,2,3,4].map(i => (
                <rect key={i} x="72" y={12 + i * 10} width="56" height="9" rx="1"
                  fill={brac.color} stroke={brac.color} strokeWidth="0.5" opacity={0.85 + i * 0.03} />
              ))}
              {[0,1,2,3,4].map(i => (
                <line key={`s${i}`} x1="72" y1={21 + i * 10} x2="128" y2={21 + i * 10}
                  stroke="#00000020" strokeWidth="0.5" />
              ))}
            </g>
          ) : brac.texture === "fabric" ? (
            <g>
              <rect x="72" y="10" width="56" height="50" rx="4" fill={brac.color} />
              {[0,1,2,3,4,5,6,7,8,9].map(i => (
                <line key={i} x1="72" y1={12 + i * 5} x2="128" y2={12 + i * 5}
                  stroke="#ffffff10" strokeWidth="0.8" />
              ))}
            </g>
          ) : (
            <g>
              <rect x="72" y="10" width="56" height="50" rx="5" fill={`url(#bg_${braceletType})`} />
              {brac.texture === "leather" && (
                <g opacity="0.15">
                  <line x1="82" y1="15" x2="82" y2="58" stroke="#000" strokeWidth="0.5" />
                  <line x1="118" y1="15" x2="118" y2="58" stroke="#000" strokeWidth="0.5" />
                </g>
              )}
            </g>
          )}
        </g>

        {/* ═══ BRACELET BOTTOM ═══ */}
        <g>
          {brac.texture === "metal" ? (
            <g>
              {[0,1,2,3,4].map(i => (
                <rect key={i} x="72" y={200 + i * 10} width="56" height="9" rx="1"
                  fill={brac.color} stroke={brac.color} strokeWidth="0.5" opacity={0.88 - i * 0.02} />
              ))}
            </g>
          ) : (
            <g>
              <rect x="72" y="200" width="56" height="50" rx="5" fill={`url(#bg_${braceletType})`} />
              {brac.texture === "leather" && (
                <g opacity="0.15">
                  <line x1="82" y1="202" x2="82" y2="248" stroke="#000" strokeWidth="0.5" />
                  <line x1="118" y1="202" x2="118" y2="248" stroke="#000" strokeWidth="0.5" />
                  {[0,1,2,3].map(i => (
                    <ellipse key={i} cx="100" cy={215 + i * 8} rx="8" ry="1.5" fill="#000" opacity="0.08" />
                  ))}
                </g>
              )}
            </g>
          )}
        </g>

        {/* ═══ CASE ═══ */}
        <g filter={tier !== "basic" ? "url(#qualityGlow)" : "url(#caseShadow)"}>
          <circle cx={cx} cy={cy} r={55} fill={mat.texture === "meteorite" ? "url(#meteorPat)" : `url(#cg_${caseMaterial})`}
            stroke={mat.gradient[mat.gradient.length - 1]} strokeWidth={2} />
          {/* Bezel */}
          <circle cx={cx} cy={cy} r={50} fill="none" stroke={mat.gradient[0]} strokeWidth={2.5} opacity={0.5} />
          {/* Shine reflection on case */}
          <ellipse cx={cx - 15} cy={cy - 20} rx="25" ry="15" fill="white" opacity={shine * 0.12}
            transform="rotate(-30 85 80)" />
        </g>

        {/* Crown */}
        <rect x={152} y={93} width={10} height={14} rx={3} fill={mat.gradient[0]} opacity={0.9} />

        {/* ═══ DIAL ═══ */}
        <circle cx={cx} cy={cy} r={r} fill="url(#dg)" />

        {/* ═══ INDICES (style-dependent) ═══ */}
        {style.indexStyle === "bold" && [...Array(12)].map((_, i) => {
          const angle = (i * 30 - 90) * Math.PI / 180;
          const isMain = i % 3 === 0;
          return <line key={i} x1={cx + Math.cos(angle) * (r - (isMain ? 10 : 7))} y1={cy + Math.sin(angle) * (r - (isMain ? 10 : 7))}
            x2={cx + Math.cos(angle) * (r - 3)} y2={cy + Math.sin(angle) * (r - 3)}
            stroke={indexColor} strokeWidth={isMain ? 2.5 : 1.5} strokeLinecap="round" opacity={0.85} />;
        })}
        {style.indexStyle === "thin" && [...Array(12)].map((_, i) => {
          const angle = (i * 30 - 90) * Math.PI / 180;
          return <line key={i} x1={cx + Math.cos(angle) * (r - 8)} y1={cy + Math.sin(angle) * (r - 8)}
            x2={cx + Math.cos(angle) * (r - 3)} y2={cy + Math.sin(angle) * (r - 3)}
            stroke={indexColor} strokeWidth={0.8} strokeLinecap="round" opacity={0.7} />;
        })}
        {style.indexStyle === "minimal" && [0, 3, 6, 9].map((i) => {
          const angle = (i * 30 - 90) * Math.PI / 180;
          return <line key={i} x1={cx + Math.cos(angle) * (r - 8)} y1={cy + Math.sin(angle) * (r - 8)}
            x2={cx + Math.cos(angle) * (r - 3)} y2={cy + Math.sin(angle) * (r - 3)}
            stroke={indexColor} strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />;
        })}
        {(style.indexStyle === "roman" || style.indexStyle === "arabic") && [...Array(12)].map((_, i) => {
          const angle = (i * 30 - 90) * Math.PI / 180;
          const tx = cx + Math.cos(angle) * (r - 10);
          const ty = cy + Math.sin(angle) * (r - 10);
          const romans = ["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
          const label = style.indexStyle === "roman" ? romans[i] : String(i === 0 ? 12 : i);
          return <text key={i} x={tx} y={ty + 2} textAnchor="middle" fill={indexColor}
            fontSize={i % 3 === 0 ? 5 : 3.5} fontWeight={i % 3 === 0 ? "bold" : "normal"}
            fontFamily={style.indexStyle === "roman" ? "serif" : "sans-serif"} opacity={0.75}>
            {label}
          </text>;
        })}

        {/* Dial text */}
        <text x={cx} y={cy - 18} textAnchor="middle" fill={indexColor} fontSize={4.5} fontWeight="bold"
          fontFamily={collectionStyle === "luxe" || collectionStyle === "vintage" ? "serif" : "sans-serif"}
          opacity={0.65} letterSpacing={0.8}>
          {(dialText || "WATCH").toUpperCase().slice(0, 14)}
        </text>
        <text x={cx} y={cy - 12} textAnchor="middle" fill={indexColor} fontSize={2.5}
          fontFamily="sans-serif" opacity={0.35} letterSpacing={0.5}>
          {collectionStyle === "sport" ? "PROFESSIONAL" : collectionStyle === "diver" ? "DIVER 200M" : "SWISS MADE"}
        </text>

        {/* Date window */}
        {style.dateWindow && (
          <g>
            <rect x={cx + 14} y={cy - 4} width={10} height={8} rx={1.5} fill="#f8f8f0" stroke={indexColor} strokeWidth={0.3} opacity={0.9} />
            <text x={cx + 19} y={cy + 2.5} textAnchor="middle" fill="#1a1a2e" fontSize={5} fontWeight="bold" fontFamily="sans-serif">
              {new Date().getDate()}
            </text>
          </g>
        )}

        {/* Sport sub-dial */}
        {style.subDials >= 1 && (
          <g>
            <circle cx={cx} cy={cy + 16} r={8} fill="none" stroke={indexColor} strokeWidth={0.4} opacity={0.4} />
            <line x1={cx} y1={cy + 16} x2={cx + 5} y2={cy + 14} stroke={indexColor} strokeWidth={0.5} opacity={0.5} />
          </g>
        )}

        {/* ═══ HANDS ═══ */}
        <line x1={cx} y1={cy}
          x2={cx + Math.cos(hourAngle * Math.PI / 180) * 22}
          y2={cy + Math.sin(hourAngle * Math.PI / 180) * 22}
          stroke={handColor} strokeWidth={3} strokeLinecap="round" opacity={0.9} />
        <line x1={cx} y1={cy}
          x2={cx + Math.cos(minuteAngle * Math.PI / 180) * 32}
          y2={cy + Math.sin(minuteAngle * Math.PI / 180) * 32}
          stroke={handColor} strokeWidth={2} strokeLinecap="round" opacity={0.85} />
        <g>
          <line x1={cx - Math.cos(secondAngle * Math.PI / 180) * 8} y1={cy - Math.sin(secondAngle * Math.PI / 180) * 8}
            x2={cx + Math.cos(secondAngle * Math.PI / 180) * 36}
            y2={cy + Math.sin(secondAngle * Math.PI / 180) * 36}
            stroke="#ef4444" strokeWidth={0.8} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={2} fill="#ef4444" />
        </g>
        <circle cx={cx} cy={cy} r={3} fill={mat.gradient[0]} stroke={handColor} strokeWidth={0.5} />

        {/* Glass reflection (quality-based) */}
        <ellipse cx={cx - 12} cy={cy - 14} rx="18" ry="10" fill="white"
          opacity={0.03 + shine * 0.08} transform="rotate(-25, 88, 86)" />
        {shine > 0.7 && (
          <ellipse cx={cx + 10} cy={cy + 8} rx="8" ry="4" fill="white"
            opacity={0.02 + (shine - 0.7) * 0.06} transform="rotate(15, 110, 108)" />
        )}
      </svg>

      {/* Tier badge */}
      {size !== "sm" && tier !== "basic" && (
        <div className={`text-xs font-bold mt-1 px-2 py-0.5 rounded-full ${
          tier === "legendary" ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" :
          tier === "premium" ? "bg-purple-500/20 text-purple-400 border border-purple-500/40" :
          "bg-blue-500/20 text-blue-400 border border-blue-500/40"
        }`}>
          {tier === "legendary" ? "✨ Haute Horlogerie" : tier === "premium" ? "👑 Premium" : "🔹 Milieu de gamme"}
        </div>
      )}
    </div>
  );
}

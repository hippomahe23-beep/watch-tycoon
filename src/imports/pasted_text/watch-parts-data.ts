import { useState, useEffect, useCallback, useMemo } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const MOVEMENTS = [
  { id: "quartz", name: "Quartz", cost: 10, quality: 5, prestige: 0, minLevel: 1, icon: "⚡" },
  { id: "quartz_pro", name: "Quartz Pro", cost: 25, quality: 10, prestige: 3, minLevel: 2, icon: "⚡" },
  { id: "meca_simple", name: "Mécanique Simple", cost: 80, quality: 15, prestige: 5, minLevel: 4, icon: "⚙️" },
  { id: "auto", name: "Automatique", cost: 150, quality: 30, prestige: 15, minLevel: 7, icon: "🔄" },
  { id: "auto_deco", name: "Auto Côtes de Genève", cost: 350, quality: 50, prestige: 30, minLevel: 12, icon: "🔄" },
  { id: "chrono", name: "Chronographe", cost: 600, quality: 60, prestige: 35, minLevel: 16, icon: "⏱️" },
  { id: "perpetual", name: "Quantième Perpétuel", cost: 2200, quality: 100, prestige: 70, minLevel: 22, icon: "📅" },
  { id: "minute_rep", name: "Répétition Minutes", cost: 3800, quality: 130, prestige: 90, minLevel: 27, icon: "🔔" },
  { id: "tourbillon", name: "Tourbillon", cost: 5000, quality: 150, prestige: 100, minLevel: 30, icon: "🌀" },
  { id: "grand_comp", name: "Grande Complication", cost: 12000, quality: 250, prestige: 180, minLevel: 38, icon: "👑" },
];

const CASES = [
  { id: "plastique", name: "Plastique", cost: 2, quality: 0, prestige: 0, minLevel: 1, color: "#9ca3af" },
  { id: "resine", name: "Résine", cost: 8, quality: 2, prestige: 2, minLevel: 2, color: "#6b7280" },
  { id: "alu", name: "Aluminium", cost: 18, quality: 5, prestige: 8, minLevel: 3, color: "#b0b8c4" },
  { id: "acier", name: "Acier 316L", cost: 45, quality: 10, prestige: 20, minLevel: 6, color: "#94a3b8" },
  { id: "bronze", name: "Bronze CuSn8", cost: 80, quality: 15, prestige: 28, minLevel: 9, color: "#b07840" },
  { id: "titane", name: "Titane Gr.5", cost: 200, quality: 25, prestige: 40, minLevel: 13, color: "#a1a1aa" },
  { id: "ceramique", name: "Céramique", cost: 400, quality: 32, prestige: 55, minLevel: 17, color: "#1a1a2e" },
  { id: "or_jaune", name: "Or Jaune 18K", cost: 900, quality: 35, prestige: 70, minLevel: 20, color: "#ffd700" },
  { id: "or_rose", name: "Or Rose 18K", cost: 1200, quality: 40, prestige: 80, minLevel: 23, color: "#e8a87c" },
  { id: "platine", name: "Platine 950", cost: 3500, quality: 60, prestige: 120, minLevel: 30, color: "#e2e8f0" },
  { id: "meteorite", name: "Météorite", cost: 6000, quality: 70, prestige: 160, minLevel: 35, color: "#8090a0" },
];

const BRACELETS = [
  { id: "gomme", name: "Gomme", cost: 1, quality: 0, prestige: 0, minLevel: 1, icon: "〰️" },
  { id: "nylon", name: "NATO Nylon", cost: 5, quality: 2, prestige: 3, minLevel: 2, icon: "🪢" },
  { id: "silicone", name: "Silicone Sport", cost: 10, quality: 4, prestige: 5, minLevel: 3, icon: "💧" },
  { id: "cuir", name: "Cuir Veau", cost: 25, quality: 8, prestige: 12, minLevel: 5, icon: "🟤" },
  { id: "acier_br", name: "Bracelet Acier", cost: 80, quality: 12, prestige: 25, minLevel: 8, icon: "⛓️" },
  { id: "cuir_croco", name: "Cuir Alligator", cost: 120, quality: 15, prestige: 30, minLevel: 11, icon: "🐊" },
  { id: "titane_br", name: "Bracelet Titane", cost: 250, quality: 20, prestige: 38, minLevel: 15, icon: "🔩" },
  { id: "caoutchouc", name: "Caoutchouc Luxe", cost: 180, quality: 14, prestige: 28, minLevel: 14, icon: "⬛" },
  { id: "or_br", name: "Bracelet Or", cost: 2000, quality: 35, prestige: 70, minLevel: 22, icon: "✨" },
  { id: "platine_br", name: "Bracelet Platine", cost: 5000, quality: 50, prestige: 100, minLevel: 32, icon: "💎" },
];

const GLASSES = [
  { id: "mineral", name: "Verre Minéral", cost: 3, quality: 2, prestige: 0, minLevel: 1 },
  { id: "hardlex", name: "Hardlex", cost: 12, quality: 5, prestige: 5, minLevel: 3 },
  { id: "saphir", name: "Saphir", cost: 60, quality: 20, prestige: 25, minLevel: 10 },
  { id: "saphir_ar", name: "Saphir AR", cost: 120, quality: 30, prestige: 35, minLevel: 16 },
  { id: "saphir_box", name: "Saphir Glace Box", cost: 250, quality: 40, prestige: 50, minLevel: 25 },
];

const EXTRAS = [
  { id: "lume", name: "Super-LumiNova", cost: 15, quality: 8, prestige: 5, minLevel: 2 },
  { id: "etanche50", name: "Étanchéité 50m", cost: 10, quality: 5, prestige: 3, minLevel: 1 },
  { id: "etanche200", name: "Étanchéité 200m", cost: 40, quality: 12, prestige: 10, minLevel: 6 },
  { id: "gravure", name: "Gravure Fond", cost: 30, quality: 5, prestige: 10, minLevel: 4 },
  { id: "guilloche", name: "Guillochage Cadran", cost: 150, quality: 18, prestige: 25, minLevel: 10 },
  { id: "squelette", name: "Cadran Squelette", cost: 300, quality: 20, prestige: 35, minLevel: 14 },
  { id: "email", name: "Cadran Émail Grand Feu", cost: 400, quality: 25, prestige: 45, minLevel: 18 },
  { id: "gmt", name: "Fonction GMT", cost: 180, quality: 15, prestige: 20, minLevel: 12 },
  { id: "moonphase", name: "Phase de Lune", cost: 250, quality: 22, prestige: 32, minLevel: 15 },
  { id: "serti", name: "Serti Diamant", cost: 2500, quality: 30, prestige: 90, minLevel: 28 },
  { id: "serti_full", name: "Full Pavé Diamants", cost: 8000, quality: 40, prestige: 150, minLevel: 35 },
  { id: "metiers_art", name: "Métiers d'Art", cost: 5000, quality: 50, prestige: 120, minLevel: 32 },
];

const UPGRADE_CATEGORIES = [
  {
    cat: "Atelier", icon: "🔧", upgrades: [
      { id: "etabli", name: "Établi de Précision", cost: 800, desc: "Défauts -10%", effect: "defect", value: 0.10 },
      { id: "etabli2", name: "Établi Horloger Pro", cost: 4000, desc: "Défauts -20% additionnel", effect: "defect", value: 0.20, requires: "etabli" },
      { id: "loupe", name: "Loupe Binoculaire", cost: 1500, desc: "Qualité +5%", effect: "quality", value: 0.05 },
      { id: "loupe2", name: "Microscope Stéréo", cost: 8000, desc: "Qualité +10% additionnel", effect: "quality", value: 0.10, requires: "loupe" },
      { id: "outils", name: "Jeu d'Outils Bergeon", cost: 600, desc: "Coûts production -5%", effect: "cost_reduction", value: 0.05 },
      { id: "outils2", name: "Outillage Complet", cost: 3000, desc: "Coûts production -8% additionnel", effect: "cost_reduction", value: 0.08, requires: "outils" },
    ]
  },
  {
    cat: "Production", icon: "🏭", upgrades: [
      { id: "cnc_mini", name: "CNC Compacte", cost: 3000, desc: "Volume max +50", effect: "volume_bonus", value: 50 },
      { id: "cnc", name: "CNC Industrielle", cost: 15000, desc: "Volume max +200", effect: "volume_bonus", value: 200, requires: "cnc_mini" },
      { id: "controle", name: "Contrôle Qualité", cost: 2000, desc: "Qualité perçue +8%", effect: "quality", value: 0.08 },
      { id: "3dprint", name: "Impression 3D Cire", cost: 5000, desc: "Coûts production -5%", effect: "cost_reduction", value: 0.05 },
      { id: "labo", name: "Laboratoire Métaux", cost: 20000, desc: "Prestige matériaux +10%", effect: "prestige", value: 0.10 },
      { id: "robot", name: "Bras Robotisé", cost: 50000, desc: "Volume max +500, Défauts -10%", effect: "volume_defect", value: { vol: 500, def: 0.10 } },
    ]
  },
  {
    cat: "Marketing", icon: "📢", upgrades: [
      { id: "site_web", name: "Site Vitrine", cost: 500, desc: "Visibilité +10%", effect: "marketing", value: 0.10 },
      { id: "insta", name: "Compte Instagram", cost: 1200, desc: "Visibilité +12%", effect: "marketing", value: 0.12, requires: "site_web" },
      { id: "magazine", name: "Pub Magazine Horlogère", cost: 5000, desc: "Prestige +8%", effect: "prestige", value: 0.08 },
      { id: "influenceur", name: "Partenariat Influenceur", cost: 12000, desc: "Visibilité +20%", effect: "marketing", value: 0.20, requires: "insta" },
      { id: "marketing_dir", name: "Directeur Marketing", cost: 35000, desc: "Visibilité +25%", effect: "marketing", value: 0.25 },
      { id: "salon", name: "Stand Watches & Wonders", cost: 80000, desc: "Prestige +20%, Visibilité +15%", effect: "prestige_marketing", value: { p: 0.20, m: 0.15 } },
    ]
  },
  {
    cat: "Boutique", icon: "🏪", upgrades: [
      { id: "comptoir", name: "Comptoir d'Accueil", cost: 400, desc: "Ventes +5%", effect: "sales", value: 0.05 },
      { id: "vitrine", name: "Vitrine Éclairée", cost: 2500, desc: "Prestige perçu +8%", effect: "prestige", value: 0.08 },
      { id: "showroom", name: "Showroom Premium", cost: 15000, desc: "Prestige +12%, Ventes +8%", effect: "prestige_sales", value: { p: 0.12, s: 0.08 }, requires: "vitrine" },
      { id: "ecommerce", name: "E-Commerce", cost: 8000, desc: "Volume ventes +15%", effect: "sales", value: 0.15, requires: "site_web" },
      { id: "boutique_flag", name: "Boutique Flagship", cost: 120000, desc: "Prestige +18%, Ventes +12%", effect: "prestige_sales", value: { p: 0.18, s: 0.12 }, requires: "showroom" },
    ]
  },
  {
    cat: "Expertise", icon: "👨‍🔧", upgrades: [
      { id: "formation", name: "Formation Continue", cost: 1000, desc: "XP gagné +10%", effect: "xp_bonus", value: 0.10 },
      { id: "apprenti_h", name: "Apprenti Horloger", cost: 3500, desc: "Qualité +6%, Coûts -3%", effect: "quality_cost", value: { q: 0.06, c: 0.03 } },
      { id: "compagnon", name: "Compagnon du Devoir", cost: 12000, desc: "Qualité +12%", effect: "quality", value: 0.12, requires: "apprenti_h" },
      { id: "master", name: "Maître Horloger", cost: 60000, desc: "Qualité +20%, Prestige +10%", effect: "quality_prestige", value: { q: 0.20, p: 0.10 }, requires: "compagnon" },
      { id: "cert_cosc", name: "Certification COSC", cost: 25000, desc: "Prestige +15%, Qualité +8%", effect: "quality_prestige", value: { q: 0.08, p: 0.15 } },
      { id: "cert_geneve", name: "Poinçon de Genève", cost: 100000, desc: "Prestige +25%", effect: "prestige", value: 0.25, requires: "cert_cosc" },
    ]
  },
];

const COMPETITORS = [
  { name: "ChroniX", tier: "budget", icon: "🔵", baseQuality: 8, basePrestige: 5, aggressivity: 0.8, growth: 1.02, color: "#4a90d9" },
  { name: "Steelmark", tier: "mid", icon: "⚪", baseQuality: 25, basePrestige: 25, aggressivity: 1.0, growth: 1.03, color: "#94a3b8" },
  { name: "Maison Vaucher", tier: "premium", icon: "🟡", baseQuality: 55, basePrestige: 60, aggressivity: 1.1, growth: 1.025, color: "#d4a030" },
  { name: "Atelier Genève", tier: "luxe", icon: "🟠", baseQuality: 100, basePrestige: 110, aggressivity: 1.2, growth: 1.02, color: "#e8855a" },
  { name: "Haute Temps SA", tier: "prestige", icon: "🔴", baseQuality: 180, basePrestige: 200, aggressivity: 1.3, growth: 1.015, color: "#c0392b" },
];

function getCompetitorStats(comp, turnNumber) {
  const mult = Math.pow(comp.growth, turnNumber);
  return {
    quality: Math.round(comp.baseQuality * mult),
    prestige: Math.round(comp.basePrestige * mult),
    score: Math.round((comp.baseQuality + comp.basePrestige) * mult * comp.aggressivity),
  };
}

function fmt(n) { return n.toLocaleString("fr-FR", { maximumFractionDigits: 0 }); }

function getTitle(level) {
  if (level >= 35) return "Légende";
  if (level >= 28) return "Grand Maître";
  if (level >= 20) return "Maître";
  if (level >= 14) return "Expert";
  if (level >= 8) return "Artisan";
  if (level >= 4) return "Compagnon";
  return "Apprenti";
}

function getXpForLevel(lvl) {
  if (lvl <= 1) return 0;
  return Math.round(40 * Math.pow(lvl, 1.65));
}

// ─── WATCH SVG ──────────────────────────────────────────────────────────────

function WatchPreview({ caseColor, movement, bracelet, glass, extras, size = 140 }) {
  const hasLume = extras?.includes("lume");
  const hasSkelette = extras?.includes("squelette");
  const hasSerti = extras?.includes("serti") || extras?.includes("serti_full");
  const hasFullPave = extras?.includes("serti_full");
  const hasEmail = extras?.includes("email");
  const hasGuilloche = extras?.includes("guilloche");
  const hasMoon = extras?.includes("moonphase");
  const hasGmt = extras?.includes("gmt");
  const isTourbillon = movement === "tourbillon" || movement === "grand_comp";
  const isChrono = movement === "chrono" || movement === "grand_comp";
  const isPerpetual = movement === "perpetual" || movement === "grand_comp";

  const bCol = bracelet === "or_br" ? "#d4a030" : bracelet === "platine_br" ? "#c8ccd0" : bracelet === "acier_br" ? "#8899aa" : bracelet === "titane_br" ? "#909aa4" : bracelet === "cuir_croco" ? "#5a3a1a" : bracelet === "cuir" ? "#8B5E3C" : bracelet === "caoutchouc" ? "#222" : bracelet === "nylon" ? "#556B2F" : bracelet === "silicone" ? "#2255aa" : "#555";

  return (
    <svg viewBox="0 0 120 160" width={size} height={size * 160 / 120} style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))" }}>
      <rect x="42" y="0" width="36" height="35" rx="4" fill={bCol} />
      <rect x="42" y="125" width="36" height="35" rx="4" fill={bCol} />
      <rect x="100" y="72" width="10" height="16" rx="3" fill={caseColor} stroke="#222" strokeWidth="0.5" />
      {isChrono && <><circle cx="105" cy="62" r="4" fill={caseColor} stroke="#222" strokeWidth="0.5" /><circle cx="105" cy="98" r="4" fill={caseColor} stroke="#222" strokeWidth="0.5" /></>}
      <circle cx="60" cy="80" r="42" fill={caseColor} stroke="#1a1a1a" strokeWidth="1.5" />
      {hasFullPave && [0,15,30,45,60,75,90,105,120,135,150,165,180,195,210,225,240,255,270,285,300,315,330,345].map(a => {
        const rad = a * Math.PI / 180; return <circle key={`p${a}`} cx={60 + Math.cos(rad) * 40} cy={80 + Math.sin(rad) * 40} r="1.2" fill="#ffd700" opacity="0.7" />;
      })}
      <circle cx="60" cy="80" r="38" fill="none" stroke="#2a2a2a" strokeWidth="1" />
      <circle cx="60" cy="80" r="35" fill={hasEmail ? "#f5f0e0" : hasSkelette ? "#1a1a1a" : hasGuilloche ? "#1a2030" : "#111820"} />
      {hasGuilloche && !hasSkelette && <>{[0,3,6,9,12,15,18,21,24,27,30].map(i => <circle key={`g${i}`} cx="60" cy="80" r={i + 5} fill="none" stroke="#2a3040" strokeWidth="0.3" />)}</>}
      {hasSkelette && <>
        <circle cx="60" cy="80" r="20" fill="none" stroke="#555" strokeWidth="0.3" />
        <circle cx="60" cy="80" r="12" fill="none" stroke="#555" strokeWidth="0.3" />
      </>}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle) => {
        const r1 = 30, r2 = 33, rad = (angle - 90) * Math.PI / 180;
        return <line key={angle} x1={60+Math.cos(rad)*r1} y1={80+Math.sin(rad)*r1} x2={60+Math.cos(rad)*r2} y2={80+Math.sin(rad)*r2}
          stroke={hasLume ? "#a8f0a0" : hasSerti ? "#ffd700" : hasEmail ? "#333" : "#c0c0c0"} strokeWidth={angle % 90 === 0 ? "2" : "1"} strokeLinecap="round" />;
      })}
      {isChrono && <><circle cx="60" cy="68" r="8" fill="none" stroke="#555" strokeWidth="0.5" /><circle cx="50" cy="80" r="6" fill="none" stroke="#555" strokeWidth="0.5" /><circle cx="70" cy="80" r="6" fill="none" stroke="#555" strokeWidth="0.5" /></>}
      {isTourbillon && <><circle cx="60" cy="92" r="8" fill="none" stroke="#aa8844" strokeWidth="0.8" /><circle cx="60" cy="92" r="5" fill="none" stroke="#aa8844" strokeWidth="0.4" /></>}
      {hasMoon && !isChrono && <><circle cx="60" cy="68" r="6" fill="#223" stroke="#555" strokeWidth="0.4" /><circle cx="58" cy="67" r="4" fill="#ffd" opacity="0.6" /></>}
      {hasGmt && <circle cx="60" cy="80" r="25" fill="none" stroke="#c04040" strokeWidth="0.4" strokeDasharray="2 2" />}
      {isPerpetual && !isChrono && <><rect x="68" y="76" width="14" height="8" rx="1" fill="none" stroke="#555" strokeWidth="0.4" /><text x="75" y="82.5" textAnchor="middle" fill="#888" fontSize="5" fontFamily="monospace">23</text></>}
      <line x1="60" y1="80" x2="60" y2="52" stroke={hasEmail ? "#222" : "#eee"} strokeWidth="2" strokeLinecap="round" />
      <line x1="60" y1="80" x2="78" y2="86" stroke={hasEmail ? "#222" : "#ddd"} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="80" x2="56" y2="60" stroke="#c0392b" strokeWidth="0.7" strokeLinecap="round" />
      <circle cx="60" cy="80" r="2.5" fill={hasEmail ? "#222" : "#fff"} />
      {hasSerti && !hasFullPave && [0,90,180,270].map(a => {
        const rad = (a-90)*Math.PI/180; return <circle key={a} cx={60+Math.cos(rad)*27} cy={80+Math.sin(rad)*27} r="2" fill="#ffd700" opacity="0.9" />;
      })}
      <ellipse cx="50" cy="68" rx="15" ry="10" fill="white" opacity={glass === "saphir_ar" || glass === "saphir_box" ? "0.04" : glass === "saphir" ? "0.08" : "0.12"} />
    </svg>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

const TABS = ["⚙️ Atelier", "🚀 Lancer", "🔧 Upgrades", "📊 Marché", "📜 Histo."];

export default function WatchTycoon() {
  const [money, setMoney] = useState(5000);
  const [xp, setXp] = useState(0);
  const [rp, setRp] = useState(0);
  const [owned, setOwned] = useState([]);
  const [tab, setTab] = useState(0);
  const [history, setHistory] = useState([]);
  const [turn, setTurn] = useState(0);

  const [selMov, setSelMov] = useState("quartz");
  const [selCase, setSelCase] = useState("plastique");
  const [selBra, setSelBra] = useState("gomme");
  const [selGlass, setSelGlass] = useState("mineral");
  const [selExtras, setSelExtras] = useState([]);
  const [colName, setColName] = useState("");
  const [volume, setVolume] = useState(30);
  const [price, setPrice] = useState("");
  const [lastResult, setLastResult] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [expandedCat, setExpandedCat] = useState(null);

  const playerLevel = useMemo(() => {
    let lvl = 1;
    while (getXpForLevel(lvl + 1) <= xp) lvl++;
    return lvl;
  }, [xp]);

  const xpCurrent = getXpForLevel(playerLevel);
  const xpNext = getXpForLevel(playerLevel + 1);
  const xpPct = Math.min(100, ((xp - xpCurrent) / Math.max(1, xpNext - xpCurrent)) * 100);
  const title = getTitle(playerLevel);

  const bonuses = useMemo(() => {
    let b = { quality: 0, prestige: 0, defect: 0, marketing: 0, sales: 0, costReduction: 0, volumeBonus: 0, xpBonus: 0 };
    for (const cat of UPGRADE_CATEGORIES) {
      for (const up of cat.upgrades) {
        if (!owned.includes(up.id)) continue;
        const e = up.effect, v = up.value;
        if (e === "quality") b.quality += v;
        else if (e === "prestige") b.prestige += v;
        else if (e === "defect") b.defect += v;
        else if (e === "marketing") b.marketing += v;
        else if (e === "sales") b.sales += v;
        else if (e === "cost_reduction") b.costReduction += v;
        else if (e === "volume_bonus") b.volumeBonus += v;
        else if (e === "xp_bonus") b.xpBonus += v;
        else if (e === "quality_cost") { b.quality += v.q; b.costReduction += v.c; }
        else if (e === "quality_prestige") { b.quality += v.q; b.prestige += v.p; }
        else if (e === "prestige_sales") { b.prestige += v.p; b.sales += v.s; }
        else if (e === "prestige_marketing") { b.prestige += v.p; b.marketing += v.m; }
        else if (e === "volume_defect") { b.volumeBonus += v.vol; b.defect += v.def; }
      }
    }
    return b;
  }, [owned]);

  const maxVolume = 50 + bonuses.volumeBonus;

  const mov = MOVEMENTS.find(m => m.id === selMov);
  const cas = CASES.find(c => c.id === selCase);
  const bra = BRACELETS.find(b => b.id === selBra);
  const gla = GLASSES.find(g => g.id === selGlass);
  const extList = EXTRAS.filter(e => selExtras.includes(e.id));

  const rawUnitCost = (mov?.cost||0)+(cas?.cost||0)+(bra?.cost||0)+(gla?.cost||0)+extList.reduce((s,e)=>s+e.cost,0);
  const unitCost = Math.round(rawUnitCost * (1 - bonuses.costReduction));
  const totalQuality = Math.round(((mov?.quality||0)+(cas?.quality||0)+(bra?.quality||0)+(gla?.quality||0)+extList.reduce((s,e)=>s+e.quality,0)) * (1+bonuses.quality) * (1-bonuses.defect*0.3));
  const totalPrestige = Math.round(((mov?.prestige||0)+(cas?.prestige||0)+(bra?.prestige||0)+(gla?.prestige||0)+extList.reduce((s,e)=>s+e.prestige,0)) * (1+bonuses.prestige));
  const totalCost = unitCost * volume;
  const idealPrice = Math.round(unitCost * 2.5);
  const score = Math.round((totalQuality + totalPrestige) * (1 + bonuses.marketing));

  function isUnlocked(minLvl) { return playerLevel >= minLvl; }
  function toggleExtra(id) { setSelExtras(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]); }

  function canBuyUpgrade(up) {
    if (owned.includes(up.id)) return false;
    if (up.requires && !owned.includes(up.requires)) return false;
    return money >= up.cost;
  }

  function buyUpgrade(up) {
    if (!canBuyUpgrade(up)) return;
    setMoney(p => p - up.cost);
    setOwned(p => [...p, up.id]);
  }

  function launch() {
    const p = parseInt(price) || idealPrice;
    if (totalCost > money) return;

    const salesBonus = 1 + bonuses.sales;
    const marketingMult = 1 + bonuses.marketing;
    const attractivite = ((totalPrestige + playerLevel * 3 + score * 0.3) * marketingMult * salesBonus) / Math.max(0.1, p / Math.max(idealPrice, 1));

    const difficultyScale = Math.max(0.6, 1 - (playerLevel * 0.008));
    const adj = attractivite / difficultyScale;

    let soldPct, verdict;
    if (adj > 90) { soldPct = 1; verdict = "Sold Out immédiat ! 🎉"; }
    else if (adj > 65) { soldPct = 0.92; verdict = "Quasi Sold Out ! 🔥"; }
    else if (adj > 45) { soldPct = 0.72; verdict = "Succès commercial ✅"; }
    else if (adj > 28) { soldPct = 0.45; verdict = "Ventes modérées 😐"; }
    else if (adj > 14) { soldPct = 0.2; verdict = "Bide commercial ❌"; }
    else { soldPct = 0.05; verdict = "Échec total 💀"; }

    const unitsSold = Math.round(volume * soldPct);
    const revenue = unitsSold * p;
    const profit = revenue - totalCost;
    const baseXp = Math.max(5, Math.round(unitsSold * 2.5 + totalQuality * 0.5 + (profit > 0 ? profit / 80 : 0)));
    const xpGain = Math.round(baseXp * (1 + bonuses.xpBonus));
    const prGain = Math.floor(unitsSold / 8);

    setMoney(prev => prev + profit);
    setXp(prev => prev + xpGain);
    setRp(prev => prev + prGain);
    setTurn(prev => prev + 1);

    const result = {
      name: colName || "Sans Nom", movement: mov?.name, caseType: cas?.name,
      bracelet: bra?.name, glass: gla?.name, extras: extList.map(e => e.name),
      volume, unitsSold, price: p, unitCost, revenue, profit, verdict,
      xpGain, prGain, quality: totalQuality, prestige: totalPrestige, score, turn: turn + 1,
    };
    setLastResult(result);
    setShowResult(true);
    setHistory(prev => [result, ...prev]);
  }

  const competitorData = useMemo(() => COMPETITORS.map(c => ({
    ...c, ...getCompetitorStats(c, turn),
  })), [turn]);

  const playerScore = score;
  const ranking = useMemo(() => {
    const all = [...competitorData.map(c => ({ name: c.name, score: c.score, icon: c.icon, color: c.color, isPlayer: false, quality: c.quality, prestige: c.prestige, tier: c.tier })),
      { name: "Votre Maison", score: playerScore, icon: "⌚", color: "#c4a864", isPlayer: true, quality: totalQuality, prestige: totalPrestige, tier: title.toLowerCase() }];
    all.sort((a, b) => b.score - a.score);
    return all;
  }, [competitorData, playerScore, totalQuality, totalPrestige, title]);

  const playerRank = ranking.findIndex(a => a.isPlayer) + 1;

  const S = {
    label: { display:"block",fontSize:10,color:"#7a7565",letterSpacing:1,textTransform:"uppercase",marginBottom:4,fontWeight:600 },
    input: { width:"100%",padding:"10px 12px",borderRadius:8,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#d0cdc5",fontSize:14,fontFamily:"monospace",outline:"none",boxSizing:"border-box" },
  };

  function Section({ title: sTitle, items, sel, onSel, showIcon, multi, selMulti, toggleMulti }) {
    return (
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, color: "#8a8575", letterSpacing: 2, textTransform: "uppercase", margin: "0 0 6px", fontWeight: 600 }}>{sTitle}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {items.map(item => {
            const locked = !isUnlocked(item.minLevel);
            const active = multi ? selMulti?.includes(item.id) : sel === item.id;
            const borderCol = multi ? (active ? "#7dcea0" : "rgba(255,255,255,0.07)") : (active ? "#c4a864" : "rgba(255,255,255,0.07)");
            const bgCol = multi ? (active ? "rgba(125,206,160,0.1)" : locked ? "rgba(255,255,255,0.015)" : "rgba(255,255,255,0.035)")
              : (active ? "rgba(196,168,100,0.12)" : locked ? "rgba(255,255,255,0.015)" : "rgba(255,255,255,0.035)");
            const txtCol = locked ? "#333" : multi ? (active ? "#7dcea0" : "#a0a090") : (active ? "#c4a864" : "#a0a090");
            return (
              <button key={item.id} disabled={locked} onClick={() => multi ? toggleMulti(item.id) : onSel(item.id)} style={{
                padding: "6px 10px", borderRadius: 7, cursor: locked ? "not-allowed" : "pointer",
                border: `1px solid ${borderCol}`, background: bgCol, color: txtCol,
                fontSize: 11, fontFamily: "'Cormorant Garamond',serif", fontWeight: 600,
                opacity: locked ? 0.4 : 1, transition: "all 0.15s",
              }}>
                {showIcon && item.icon ? `${item.icon} ` : ""}{item.name}
                <span style={{ fontSize: 9, marginLeft: 3, opacity: 0.5 }}>{fmt(item.cost)}€</span>
                {locked && <span style={{ fontSize: 8, marginLeft: 2 }}>🔒{item.minLevel}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(170deg,#0a0a0f 0%,#10121a 40%,#0d0f15 100%)",
      color: "#e0ddd5", fontFamily: "'Cormorant Garamond','Georgia',serif", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position:"fixed",inset:0,opacity:0.025,pointerEvents:"none",
        backgroundImage:`url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23fff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

      {/* HEADER */}
      <div style={{
        padding:"14px 16px 8px", borderBottom:"1px solid rgba(196,168,100,0.12)",
        background:"linear-gradient(180deg,rgba(10,10,15,0.97),rgba(10,10,15,0.85))",
        backdropFilter:"blur(10px)", position:"sticky",top:0,zIndex:20,
      }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10 }}>
          <div>
            <h1 style={{
              fontSize:18,fontWeight:700,margin:0,
              background:"linear-gradient(135deg,#c4a864,#f0d890,#c4a864)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              letterSpacing:2,textTransform:"uppercase",
            }}>⌚ Maison Horlogère</h1>
            <div style={{ fontSize:10,color:"#8a8575",marginTop:1,letterSpacing:1,fontFamily:"monospace",display:"flex",gap:6,alignItems:"center",flexWrap:"wrap" }}>
              <span>{title}</span><span style={{color:"#444"}}>·</span>
              <span>Niv.{playerLevel}</span><span style={{color:"#444"}}>·</span>
              <span style={{ color:playerRank<=2?"#c4a864":playerRank<=4?"#7dcea0":"#a09a8a" }}>#{playerRank} mondial</span>
            </div>
          </div>
          <div style={{ textAlign:"right",flexShrink:0 }}>
            <div style={{ fontSize:16,fontWeight:700,color:"#c4a864",fontFamily:"monospace" }}>{fmt(money)} €</div>
            <div style={{ fontSize:9,color:"#5a5545",marginTop:1 }}>PR: {rp} · Tour {turn}</div>
          </div>
        </div>
        <div style={{ marginTop:6,height:3,background:"rgba(255,255,255,0.05)",borderRadius:2 }}>
          <div style={{ height:"100%",borderRadius:2,width:`${xpPct}%`,background:"linear-gradient(90deg,#c4a864,#f0d890)",transition:"width 0.5s" }} />
        </div>
        <div style={{ fontSize:8,color:"#3a3530",marginTop:2,fontFamily:"monospace" }}>
          {fmt(xp)} / {fmt(xpNext)} XP
        </div>
      </div>

      {/* TABS */}
      <div style={{ display:"flex",borderBottom:"1px solid rgba(196,168,100,0.08)",background:"rgba(10,10,15,0.5)",overflowX:"auto" }}>
        {TABS.map((t,i) => (
          <button key={t} onClick={()=>{setTab(i);setShowResult(false);}} style={{
            flex:1,padding:"9px 2px",border:"none",cursor:"pointer",minWidth:0,
            background:tab===i?"rgba(196,168,100,0.07)":"transparent",
            color:tab===i?"#c4a864":"#4a4535",
            fontSize:10,fontWeight:600,letterSpacing:0.3,
            borderBottom:tab===i?"2px solid #c4a864":"2px solid transparent",
            fontFamily:"'Cormorant Garamond',serif",transition:"all 0.2s",whiteSpace:"nowrap",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"12px 16px 100px",maxWidth:600,margin:"0 auto" }}>

        {/* RESULT MODAL */}
        {showResult && lastResult && (
          <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",zIndex:50,display:"flex",alignItems:"center",justifyContent:"center",padding:16 }} onClick={()=>setShowResult(false)}>
            <div onClick={e=>e.stopPropagation()} style={{
              background:"linear-gradient(145deg,#161820,#1a1c28)",border:"1px solid rgba(196,168,100,0.25)",
              borderRadius:14,padding:20,maxWidth:380,width:"100%",boxShadow:"0 24px 60px rgba(0,0,0,0.6)",maxHeight:"90vh",overflowY:"auto",
            }}>
              <div style={{ textAlign:"center",marginBottom:10 }}>
                <div style={{ fontSize:30,marginBottom:2 }}>{lastResult.profit>0?"🏆":"📉"}</div>
                <h2 style={{ fontSize:18,fontWeight:700,margin:0,color:"#c4a864" }}>« {lastResult.name} »</h2>
                <div style={{ fontSize:14,marginTop:4,fontWeight:600,color:lastResult.profit>0?"#7dcea0":"#e07070" }}>{lastResult.verdict}</div>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:11,fontFamily:"monospace" }}>
                {[["Vendues",`${lastResult.unitsSold}/${lastResult.volume}`],["Prix",`${fmt(lastResult.price)} €`],
                  ["Revenu",`${fmt(lastResult.revenue)} €`],["Profit",`${lastResult.profit>=0?"+":""}${fmt(lastResult.profit)} €`],
                  ["XP",`+${fmt(lastResult.xpGain)}`],["PR",`+${lastResult.prGain}`],
                ].map(([l,v])=>(
                  <div key={l} style={{ background:"rgba(255,255,255,0.03)",borderRadius:6,padding:"5px 8px",border:"1px solid rgba(255,255,255,0.04)" }}>
                    <div style={{ color:"#5a5545",fontSize:8,letterSpacing:1,textTransform:"uppercase" }}>{l}</div>
                    <div style={{ fontSize:12,fontWeight:700,marginTop:1,color:l==="Profit"?(lastResult.profit>=0?"#7dcea0":"#e07070"):"#c0bdb5" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop:10,padding:8,borderRadius:6,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.04)" }}>
                <div style={{fontSize:8,color:"#5a5545",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>VS Concurrence</div>
                {competitorData.map(c => (
                  <div key={c.name} style={{ display:"flex",alignItems:"center",gap:5,marginBottom:2,fontSize:10,fontFamily:"monospace" }}>
                    <span style={{width:12,textAlign:"center"}}>{c.icon}</span>
                    <span style={{flex:1,color:"#7a7565"}}>{c.name}</span>
                    <span style={{color:lastResult.score>c.score?"#7dcea0":"#e07070",fontWeight:600}}>{c.score}</span>
                  </div>
                ))}
                <div style={{ display:"flex",alignItems:"center",gap:5,marginTop:3,paddingTop:3,borderTop:"1px solid rgba(255,255,255,0.05)",fontSize:10,fontFamily:"monospace" }}>
                  <span style={{width:12,textAlign:"center"}}>⌚</span>
                  <span style={{flex:1,color:"#c4a864",fontWeight:700}}>Vous</span>
                  <span style={{color:"#c4a864",fontWeight:700}}>{lastResult.score}</span>
                </div>
              </div>
              <button onClick={()=>setShowResult(false)} style={{
                width:"100%",marginTop:12,padding:"10px 0",
                background:"linear-gradient(135deg,#c4a864,#a08840)",
                color:"#0a0a0f",border:"none",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer",
                letterSpacing:1,fontFamily:"'Cormorant Garamond',serif",
              }}>Continuer</button>
            </div>
          </div>
        )}

        {/* ATELIER */}
        {tab === 0 && (
          <div>
            <div style={{ display:"flex",justifyContent:"center",margin:"10px 0 12px" }}>
              <WatchPreview caseColor={cas?.color||"#999"} movement={selMov} bracelet={selBra} glass={selGlass} extras={selExtras} size={110} />
            </div>
            <div style={{ display:"flex",gap:5,justifyContent:"center",marginBottom:14,fontFamily:"monospace",fontSize:10 }}>
              {[["Coût",`${fmt(unitCost)}€`,"#a0a0a0"],["Qualité",totalQuality,"#6db3f2"],["Prestige",totalPrestige,"#c4a864"],["Score",score,"#b07de0"]].map(([l,v,c])=>(
                <div key={l} style={{ background:"rgba(255,255,255,0.035)",borderRadius:6,padding:"4px 10px",border:"1px solid rgba(255,255,255,0.05)",textAlign:"center" }}>
                  <div style={{ color:"#4a4535",fontSize:7,letterSpacing:1,textTransform:"uppercase" }}>{l}</div>
                  <div style={{ color:c,fontWeight:700,fontSize:12,marginTop:1 }}>{v}</div>
                </div>
              ))}
            </div>
            <Section title="Mouvement" items={MOVEMENTS} sel={selMov} onSel={setSelMov} showIcon />
            <Section title="Boîtier" items={CASES} sel={selCase} onSel={setSelCase} />
            <Section title="Bracelet" items={BRACELETS} sel={selBra} onSel={setSelBra} showIcon />
            <Section title="Verre" items={GLASSES} sel={selGlass} onSel={setSelGlass} />
            <Section title="Complications & Finitions" items={EXTRAS} multi selMulti={selExtras} toggleMulti={toggleExtra} />
          </div>
        )}

        {/* LANCER */}
        {tab === 1 && (
          <div>
            <div style={{ display:"flex",gap:12,alignItems:"flex-start",marginBottom:14,marginTop:4 }}>
              <WatchPreview caseColor={cas?.color||"#999"} movement={selMov} bracelet={selBra} glass={selGlass} extras={selExtras} size={75} />
              <div style={{ flex:1 }}>
                <div style={{ fontSize:9,color:"#5a5545",letterSpacing:1,textTransform:"uppercase",marginBottom:2 }}>Récapitulatif</div>
                <div style={{ fontSize:10,fontFamily:"monospace",color:"#9a958a",lineHeight:1.6 }}>
                  {mov?.icon} {mov?.name} · {cas?.name}<br/>{bra?.name} · {gla?.name}<br/>
                  {extList.length>0&&<>+ {extList.map(e=>e.name).join(", ")}<br/></>}
                  <span style={{color:"#6db3f2"}}>Q:{totalQuality}</span> · <span style={{color:"#c4a864"}}>P:{totalPrestige}</span> · <span style={{color:"#b07de0"}}>S:{score}</span>
                </div>
              </div>
            </div>
            <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
              <div>
                <label style={S.label}>Nom de la Collection</label>
                <input value={colName} onChange={e=>setColName(e.target.value)} placeholder="Ex: Chrono Midnight..." style={S.input} />
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
                <div>
                  <label style={S.label}>Volume (max {maxVolume})</label>
                  <input type="number" value={volume} onChange={e=>setVolume(Math.max(1,Math.min(maxVolume,parseInt(e.target.value)||1)))} style={S.input} />
                </div>
                <div>
                  <label style={S.label}>Prix de Vente (€)</label>
                  <input type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder={`~${fmt(idealPrice)}€`} style={S.input} />
                </div>
              </div>
            </div>
            <div style={{ margin:"12px 0",padding:12,borderRadius:8,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.05)",fontFamily:"monospace",fontSize:11 }}>
              {[["Coût production",`${fmt(totalCost)} €`,totalCost>money?"#e07070":"#c0bdb5"],
                ["Prix idéal",`~${fmt(idealPrice)} €`,"#c4a864"],
                ["Après prod.",`${fmt(money-totalCost)} €`,money-totalCost<0?"#e07070":"#7dcea0"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                  <span style={{color:"#6a6555"}}>{l}</span><span style={{color:c}}>{v}</span>
                </div>
              ))}
            </div>
            {price && (()=>{
              const p = parseInt(price); const ratio = p / Math.max(idealPrice,1);
              let hint,clr;
              if(ratio>4){hint="Prix exorbitant — ventes très faibles";clr="#e07070";}
              else if(ratio>2.5){hint="Élevé — risque de stocks";clr="#e0a070";}
              else if(ratio>1.5){hint="Premium — marge confortable";clr="#c4a864";}
              else if(ratio>0.8){hint="Attractif — bonnes ventes";clr="#7dcea0";}
              else{hint="Prix cassé — tu perds de l'argent !";clr="#e07070";}
              return <div style={{fontSize:10,color:clr,marginBottom:10,fontStyle:"italic"}}>💡 {hint}</div>;
            })()}
            <button onClick={launch} disabled={totalCost>money||volume<1} style={{
              width:"100%",padding:"12px 0",borderRadius:10,
              background:totalCost>money?"rgba(255,255,255,0.04)":"linear-gradient(135deg,#c4a864,#a08840)",
              color:totalCost>money?"#444":"#0a0a0f",border:"none",fontSize:13,fontWeight:700,cursor:totalCost>money?"not-allowed":"pointer",
              letterSpacing:1,fontFamily:"'Cormorant Garamond',serif",textTransform:"uppercase",
              boxShadow:totalCost>money?"none":"0 4px 20px rgba(196,168,100,0.3)",transition:"all 0.2s",
            }}>
              {totalCost>money?`Insuffisant (${fmt(totalCost-money)}€)`:"🚀 Lancer la Collection"}
            </button>
          </div>
        )}

        {/* UPGRADES */}
        {tab === 2 && (
          <div style={{ marginTop:6 }}>
            {UPGRADE_CATEGORIES.map((cat) => {
              const isOpen = expandedCat === cat.cat;
              const ownedCount = cat.upgrades.filter(u => owned.includes(u.id)).length;
              return (
                <div key={cat.cat} style={{ marginBottom:6 }}>
                  <button onClick={() => setExpandedCat(isOpen ? null : cat.cat)} style={{
                    width:"100%",display:"flex",alignItems:"center",gap:8,padding:"10px 12px",
                    borderRadius:8,border:"1px solid rgba(255,255,255,0.05)",cursor:"pointer",
                    background:isOpen?"rgba(196,168,100,0.06)":"rgba(255,255,255,0.02)",
                    color:"#d0cdc5",fontSize:13,fontWeight:700,fontFamily:"'Cormorant Garamond',serif",transition:"all 0.2s",
                  }}>
                    <span style={{fontSize:20}}>{cat.icon}</span>
                    <span style={{flex:1,textAlign:"left"}}>{cat.cat}</span>
                    <span style={{fontSize:10,fontFamily:"monospace",color:ownedCount===cat.upgrades.length?"#7dcea0":"#6a6555"}}>{ownedCount}/{cat.upgrades.length}</span>
                    <span style={{fontSize:12,color:"#4a4535",transform:isOpen?"rotate(180deg)":"",transition:"transform 0.2s"}}>▼</span>
                  </button>
                  {isOpen && (
                    <div style={{ display:"flex",flexDirection:"column",gap:5,padding:"6px 0 2px" }}>
                      {cat.upgrades.map(up => {
                        const isOwned = owned.includes(up.id);
                        const missingReq = up.requires && !owned.includes(up.requires);
                        const canAfford = money >= up.cost;
                        const available = !isOwned && !missingReq && canAfford;
                        const reqName = up.requires ? cat.upgrades.find(u=>u.id===up.requires)?.name : null;
                        return (
                          <div key={up.id} style={{
                            padding:"10px 12px",borderRadius:8,display:"flex",alignItems:"center",gap:10,
                            background:isOwned?"rgba(125,206,160,0.04)":"rgba(255,255,255,0.02)",
                            border:isOwned?"1px solid rgba(125,206,160,0.12)":"1px solid rgba(255,255,255,0.04)",
                            opacity:missingReq&&!isOwned?0.4:1,
                          }}>
                            <div style={{flex:1}}>
                              <div style={{fontSize:12,fontWeight:700,color:isOwned?"#7dcea0":"#c0bdb5"}}>{up.name} {isOwned&&"✓"}</div>
                              <div style={{fontSize:9,color:"#5a5545",marginTop:1}}>{up.desc}</div>
                              {missingReq&&!isOwned&&<div style={{fontSize:8,color:"#c4a864",marginTop:1}}>Requiert : {reqName}</div>}
                            </div>
                            {!isOwned && (
                              <button onClick={()=>buyUpgrade(up)} disabled={!available} style={{
                                padding:"6px 10px",borderRadius:6,
                                background:available?"rgba(196,168,100,0.12)":"rgba(255,255,255,0.02)",
                                color:available?"#c4a864":"#333",
                                border:available?"1px solid rgba(196,168,100,0.25)":"1px solid rgba(255,255,255,0.04)",
                                fontSize:10,fontWeight:700,cursor:available?"pointer":"not-allowed",
                                fontFamily:"monospace",whiteSpace:"nowrap",
                              }}>{fmt(up.cost)} €</button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ marginTop:12,padding:10,borderRadius:8,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.04)" }}>
              <div style={{fontSize:9,color:"#5a5545",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>Bonus actifs</div>
              <div style={{fontSize:10,fontFamily:"monospace",color:"#7a7565",lineHeight:1.8}}>
                {bonuses.quality>0&&<div>Qualité <span style={{color:"#6db3f2"}}>+{(bonuses.quality*100).toFixed(0)}%</span></div>}
                {bonuses.prestige>0&&<div>Prestige <span style={{color:"#c4a864"}}>+{(bonuses.prestige*100).toFixed(0)}%</span></div>}
                {bonuses.defect>0&&<div>Défauts <span style={{color:"#7dcea0"}}>-{(bonuses.defect*100).toFixed(0)}%</span></div>}
                {bonuses.costReduction>0&&<div>Coûts <span style={{color:"#7dcea0"}}>-{(bonuses.costReduction*100).toFixed(0)}%</span></div>}
                {bonuses.marketing>0&&<div>Visibilité <span style={{color:"#b07de0"}}>+{(bonuses.marketing*100).toFixed(0)}%</span></div>}
                {bonuses.sales>0&&<div>Ventes <span style={{color:"#7dcea0"}}>+{(bonuses.sales*100).toFixed(0)}%</span></div>}
                {bonuses.volumeBonus>0&&<div>Volume max <span style={{color:"#a0a0a0"}}>+{bonuses.volumeBonus}</span></div>}
                {bonuses.xpBonus>0&&<div>Bonus XP <span style={{color:"#f0d890"}}>+{(bonuses.xpBonus*100).toFixed(0)}%</span></div>}
                {Object.values(bonuses).every(v=>v===0)&&<div style={{color:"#333",fontStyle:"italic"}}>Aucun bonus actif</div>}
              </div>
            </div>
          </div>
        )}

        {/* MARCHÉ */}
        {tab === 3 && (
          <div style={{ marginTop:6 }}>
            <div style={{ fontSize:10,color:"#8a8575",letterSpacing:2,textTransform:"uppercase",margin:"0 0 10px",fontWeight:600 }}>Classement mondial · Tour {turn}</div>
            <div style={{ display:"flex",flexDirection:"column",gap:5 }}>
              {ranking.map((entry, idx) => {
                const barW = Math.min(100, (entry.score / Math.max(1, ranking[0].score)) * 100);
                return (
                  <div key={entry.name} style={{
                    padding:"10px 12px",borderRadius:8,
                    background:entry.isPlayer?"rgba(196,168,100,0.08)":"rgba(255,255,255,0.02)",
                    border:entry.isPlayer?"1px solid rgba(196,168,100,0.2)":"1px solid rgba(255,255,255,0.04)",
                  }}>
                    <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:4 }}>
                      <div style={{
                        width:22,height:22,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                        fontSize:10,fontWeight:700,fontFamily:"monospace",
                        background:idx===0?"rgba(255,215,0,0.15)":idx===1?"rgba(192,192,192,0.1)":idx===2?"rgba(205,127,50,0.1)":"rgba(255,255,255,0.03)",
                        color:idx===0?"#ffd700":idx===1?"#c0c0c0":idx===2?"#cd7f32":"#555",
                        border:`1px solid ${idx<3?"rgba(255,255,255,0.1)":"rgba(255,255,255,0.04)"}`,
                      }}>{idx+1}</div>
                      <span style={{fontSize:14}}>{entry.icon}</span>
                      <span style={{ flex:1,fontSize:12,fontWeight:700,color:entry.isPlayer?"#c4a864":"#b0ada5" }}>{entry.name}</span>
                      <span style={{ fontSize:13,fontWeight:700,fontFamily:"monospace",color:entry.isPlayer?"#c4a864":entry.color }}>{entry.score}</span>
                    </div>
                    <div style={{ height:3,background:"rgba(255,255,255,0.04)",borderRadius:2,overflow:"hidden" }}>
                      <div style={{
                        height:"100%",width:`${barW}%`,borderRadius:2,
                        background:entry.isPlayer?"linear-gradient(90deg,#c4a864,#f0d890)":`linear-gradient(90deg,${entry.color}66,${entry.color})`,
                        transition:"width 0.4s",
                      }} />
                    </div>
                    <div style={{ display:"flex",gap:10,marginTop:4,fontSize:9,fontFamily:"monospace",color:"#5a5545" }}>
                      <span>Q: {entry.quality}</span><span>P: {entry.prestige}</span><span style={{textTransform:"capitalize"}}>{entry.tier}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop:12,padding:10,borderRadius:8,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.04)" }}>
              <div style={{fontSize:9,color:"#5a5545",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>💡 Analyse</div>
              <div style={{fontSize:10,color:"#8a8575",lineHeight:1.6}}>
                {playerRank===1?"Vous dominez le marché ! Maintenez l'avance en innovant.":
                 playerRank===2?"Excellent positionnement — un effort marketing pourrait suffire !":
                 playerRank<=4?"Solide milieu de gamme. Montez en qualité ou prestige pour grimper.":
                 "Les concurrents progressent chaque tour. Investissez dans les upgrades et des prix compétitifs !"}
                {turn>0&&<span style={{color:"#6a6555"}}> Les rivaux gagnent en force à chaque lancement.</span>}
              </div>
            </div>
          </div>
        )}

        {/* HISTORIQUE */}
        {tab === 4 && (
          <div>
            <div style={{ fontSize:10,color:"#8a8575",letterSpacing:2,textTransform:"uppercase",margin:"8px 0 8px",fontWeight:600 }}>
              Historique ({history.length} collection{history.length>1?"s":""})
            </div>
            {history.length === 0 ? (
              <div style={{ textAlign:"center",padding:30,color:"#2a2520",fontStyle:"italic",fontSize:12 }}>
                Aucune collection lancée.<br/>Crée ta première montre !
              </div>
            ) : (
              <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
                {history.map((h,i) => (
                  <div key={i} style={{ padding:10,borderRadius:8,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.04)" }}>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"baseline" }}>
                      <div style={{ fontSize:12,fontWeight:700,color:"#c4a864" }}>« {h.name} »</div>
                      <div style={{ fontSize:11,fontWeight:700,fontFamily:"monospace",color:h.profit>=0?"#7dcea0":"#e07070" }}>
                        {h.profit>=0?"+":""}{fmt(h.profit)} €
                      </div>
                    </div>
                    <div style={{ fontSize:9,color:"#4a4535",marginTop:2,fontFamily:"monospace" }}>
                      T{h.turn} · {h.movement} · {h.caseType} · {h.unitsSold}/{h.volume} à {fmt(h.price)}€ · Score {h.score}
                    </div>
                    <div style={{ fontSize:10,marginTop:2,color:"#7a7565" }}>{h.verdict}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

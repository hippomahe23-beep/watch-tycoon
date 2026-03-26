import { useState, useEffect, useCallback, useMemo } from "react";
import { WatchPreview } from "./components/WatchPreview";
import { TutorialGuide, GuideTip } from "./components/TutorialGuide";
import { VisualBureau } from "./components/VisualBureau";
import { EventPopup } from "./components/EventPopup";
import { LevelUpPopup } from "./components/LevelUpPopup";

// ─── DATA ───────────────────────────────────────────────────────────────────

// Types d'aiguilles
const HANDS = [
  { id: "baton", name: "Bâtons", cost: 1, quality: 0, prestige: 0, minLevel: 1 },
  { id: "alpha", name: "Alpha", cost: 3, quality: 2, prestige: 3, minLevel: 1 },
  { id: "feuille", name: "Feuilles", cost: 5, quality: 3, prestige: 5, minLevel: 3 },
  { id: "dauphine", name: "Dauphine", cost: 8, quality: 5, prestige: 8, minLevel: 5 },
  { id: "lancette", name: "Lancettes", cost: 12, quality: 6, prestige: 10, minLevel: 8 },
  { id: "skeleton", name: "Squelettes", cost: 15, quality: 8, prestige: 12, minLevel: 12 },
  { id: "breguet", name: "Breguet", cost: 25, quality: 10, prestige: 20, minLevel: 18 },
];

// Couleurs de cadran
const DIAL_COLORS = [
  { id: "noir", name: "Noir", cost: 0, prestige: 0 },
  { id: "blanc", name: "Blanc", cost: 0, prestige: 1 },
  { id: "bleu", name: "Bleu", cost: 2, prestige: 3 },
  { id: "vert", name: "Vert", cost: 2, prestige: 3 },
  { id: "gris", name: "Gris", cost: 1, prestige: 2 },
  { id: "rouge", name: "Rouge", cost: 3, prestige: 4, minLevel: 2 },
  { id: "bordeaux", name: "Bordeaux", cost: 5, prestige: 6, minLevel: 4 },
  { id: "orange", name: "Orange", cost: 3, prestige: 4, minLevel: 3 },
  { id: "turquoise", name: "Turquoise", cost: 4, prestige: 5, minLevel: 5 },
  { id: "rose", name: "Rose", cost: 6, prestige: 7, minLevel: 6 },
  { id: "violet", name: "Violet", cost: 5, prestige: 6, minLevel: 7 },
  { id: "champagne", name: "Champagne", cost: 8, prestige: 8 },
  { id: "nacre", name: "Nacre", cost: 20, prestige: 15 },
  { id: "meteorite", name: "Météorite", cost: 100, prestige: 40, minLevel: 25 },
];

// Boutons/Couronnes
const CROWNS = [
  { id: "simple", name: "Couronne Simple", cost: 1, quality: 0, prestige: 0 },
  { id: "vissee", name: "Vissée", cost: 5, quality: 5, prestige: 3 },
  { id: "onion", name: "Oignon", cost: 8, quality: 3, prestige: 8, minLevel: 5 },
  { id: "decor", name: "Déco Guillochée", cost: 15, quality: 5, prestige: 12, minLevel: 10 },
  { id: "serti", name: "Sertie", cost: 50, quality: 8, prestige: 25, minLevel: 15 },
];

// Logos
const LOGOS = [
  { id: "aucun", name: "Aucun Logo", cost: 0, prestige: 0 },
  { id: "simple", name: "Logo Simple", cost: 10, prestige: 2 },
  { id: "relief", name: "Logo Relief", cost: 25, prestige: 8, minLevel: 5 },
  { id: "applique", name: "Appliqué", cost: 50, prestige: 15, minLevel: 10 },
  { id: "email", name: "Émail", cost: 100, prestige: 30, minLevel: 18 },
];

// Qualité boîtier
const CASE_QUALITY = [
  { id: "standard", name: "Standard", mult: 1.0, prestigeMult: 1.0 },
  { id: "poli", name: "Poli Miroir", mult: 1.1, prestigeMult: 1.15, cost: 20, minLevel: 5 },
  { id: "brosse", name: "Brossé Satiné", mult: 1.05, prestigeMult: 1.1, cost: 15, minLevel: 3 },
  { id: "mixte", name: "Finition Mixte", mult: 1.2, prestigeMult: 1.3, cost: 50, minLevel: 10 },
  { id: "cotes_geneve", name: "Côtes de Genève", mult: 1.3, prestigeMult: 1.5, cost: 120, minLevel: 18 },
];

// Formes de boîtier
const CASE_SHAPES = [
  { id: "round", name: "Rond Classique", prestige: 0, cost: 0, minLevel: 1, icon: "⭕" },
  { id: "cushion", name: "Coussin", prestige: 5, cost: 10, minLevel: 2, icon: "◼️" },
  { id: "square", name: "Carré", prestige: 8, cost: 15, minLevel: 3, icon: "⬛" },
  { id: "rectangle", name: "Rectangulaire", prestige: 10, cost: 20, minLevel: 5, icon: "▬" },
  { id: "tonneau", name: "Tonneau", prestige: 15, cost: 35, minLevel: 8, icon: "🛢️" },
  { id: "octagon", name: "Octogonal", prestige: 20, cost: 50, minLevel: 12, icon: "⬢" },
  { id: "asymmetric", name: "Asymétrique", prestige: 25, cost: 80, minLevel: 18, icon: "◆" },
];

// Options LED (futur)
const LED_OPTIONS = [
  { id: "none", name: "Aucun", cost: 0, quality: 0, prestige: 0, minLevel: 1 },
  { id: "backlight", name: "Rétroéclairage Simple", cost: 50, quality: 5, prestige: 8, minLevel: 10, minYear: 2000 },
  { id: "lume", name: "SuperLuminova", cost: 30, quality: 8, prestige: 12, minLevel: 8, minYear: 1995 },
  { id: "tritium", name: "Tritium Tubes", cost: 80, quality: 10, prestige: 18, minLevel: 15, minYear: 1990 },
  { id: "rgb", name: "LED RGB", cost: 120, quality: 12, prestige: 15, minLevel: 20, minYear: 2010 },
  { id: "oled", name: "Affichage OLED", cost: 200, quality: 20, prestige: 25, minLevel: 25, minYear: 2015 },
];

// ─── COLLECTION STYLES ───────────────────────────────────────────────────
const COLLECTION_STYLES = [
  { id: "classic", name: "Classique", icon: "🕰️", desc: "Élégance intemporelle", minLevel: 1, prestigeBonus: 0, demandBonus: 0.05,
    synergies: [{ components: ["meca_simple", "acier", "cuir"], bonus: 10, label: "Tradition" }] },
  { id: "sport", name: "Sport", icon: "🏃", desc: "Performance et robustesse", minLevel: 2, prestigeBonus: 0.05, demandBonus: 0.10,
    synergies: [{ components: ["chrono", "acier", "acier_br"], bonus: 20, label: "Chrono Sport" },
                { components: ["auto", "titane", "silicone"], bonus: 15, label: "Sport Tech" }] },
  { id: "luxe", name: "Luxe", icon: "💎", desc: "Prestige et raffinement", minLevel: 6, prestigeBonus: 0.20, demandBonus: -0.05,
    synergies: [{ components: ["or_jaune", "cuir_croco"], bonus: 25, label: "Grand Luxe" },
                { components: ["or_rose", "auto_deco"], bonus: 30, label: "Haute Horlogerie" }] },
  { id: "vintage", name: "Vintage", icon: "📻", desc: "Charme rétro et nostalgie", minLevel: 4, prestigeBonus: 0.10, demandBonus: 0.08,
    synergies: [{ components: ["meca_simple", "cuir"], bonus: 12, label: "Rétro Charme" },
                { components: ["cushion"], bonus: 8, label: "Boîtier Coussin" }] },
  { id: "modern", name: "Moderne", icon: "⬡", desc: "Design avant-gardiste", minLevel: 8, prestigeBonus: 0.08, demandBonus: 0.12,
    synergies: [{ components: ["ceramique", "caoutchouc"], bonus: 18, label: "Tech Moderne" },
                { components: ["titane", "saphir_ar"], bonus: 15, label: "Future Classic" }] },
  { id: "diver", name: "Plongée", icon: "🤿", desc: "Outil professionnel sous-marin", minLevel: 5, prestigeBonus: 0.08, demandBonus: 0.10,
    synergies: [{ components: ["acier", "silicone", "etanche200"], bonus: 20, label: "Pro Diver" },
                { components: ["titane", "caoutchouc"], bonus: 15, label: "Deep Sea" }] },
];

const MOVEMENTS = [
  { id: "quartz", name: "Quartz", cost: 10, quality: 5, prestige: 0, minLevel: 1, icon: "⚡", minYear: 1970, complexity: 1 },
  { id: "quartz_pro", name: "Quartz Pro", cost: 25, quality: 10, prestige: 3, minLevel: 2, icon: "⚡", minYear: 1975, complexity: 2 },
  { id: "meca_simple", name: "Mécanique Simple", cost: 80, quality: 15, prestige: 5, minLevel: 4, icon: "⚙️", minYear: 1950, complexity: 3 },
  { id: "auto", name: "Automatique", cost: 150, quality: 30, prestige: 15, minLevel: 7, icon: "🔄", minYear: 1955, complexity: 5 },
  { id: "auto_deco", name: "Auto Côtes de Genève", cost: 350, quality: 50, prestige: 30, minLevel: 12, icon: "🔄", minYear: 1960, complexity: 8 },
  { id: "chrono", name: "Chronographe", cost: 600, quality: 60, prestige: 35, minLevel: 16, icon: "⏱️", minYear: 1965, complexity: 12 },
  { id: "perpetual", name: "Quantième Perpétuel", cost: 2200, quality: 100, prestige: 70, minLevel: 22, icon: "📅", minYear: 1980, complexity: 20 },
  { id: "minute_rep", name: "Répétition Minutes", cost: 3800, quality: 130, prestige: 90, minLevel: 27, icon: "🔔", minYear: 1985, complexity: 30 },
  { id: "tourbillon", name: "Tourbillon", cost: 5000, quality: 150, prestige: 100, minLevel: 30, icon: "🌀", minYear: 1990, complexity: 40 },
  { id: "grand_comp", name: "Grande Complication", cost: 12000, quality: 250, prestige: 180, minLevel: 38, icon: "👑", minYear: 1995, complexity: 60 },
];

const CASES = [
  { id: "plastique", name: "Plastique", cost: 2, quality: 0, prestige: 0, minLevel: 1, color: "#9ca3af", minYear: 1950 },
  { id: "resine", name: "Résine", cost: 8, quality: 2, prestige: 2, minLevel: 2, color: "#6b7280", minYear: 1955 },
  { id: "alu", name: "Aluminium", cost: 18, quality: 5, prestige: 8, minLevel: 3, color: "#b0b8c4", minYear: 1960 },
  { id: "acier", name: "Acier 316L", cost: 45, quality: 10, prestige: 20, minLevel: 6, color: "#94a3b8", minYear: 1950 },
  { id: "bronze", name: "Bronze CuSn8", cost: 80, quality: 15, prestige: 28, minLevel: 9, color: "#b07840", minYear: 1950 },
  { id: "titane", name: "Titane Gr.5", cost: 200, quality: 25, prestige: 40, minLevel: 13, color: "#a1a1aa", minYear: 1970 },
  { id: "ceramique", name: "Céramique", cost: 400, quality: 32, prestige: 55, minLevel: 17, color: "#1a1a2e", minYear: 1985 },
  { id: "or_jaune", name: "Or Jaune 18K", cost: 900, quality: 35, prestige: 70, minLevel: 20, color: "#ffd700", minYear: 1950 },
  { id: "or_rose", name: "Or Rose 18K", cost: 1200, quality: 40, prestige: 80, minLevel: 23, color: "#e8a87c", minYear: 1960 },
  { id: "platine", name: "Platine 950", cost: 3500, quality: 60, prestige: 120, minLevel: 30, color: "#e2e8f0", minYear: 1950 },
  { id: "meteorite", name: "Météorite", cost: 6000, quality: 70, prestige: 160, minLevel: 35, color: "#8090a0", minYear: 1990 },
];

const BRACELETS = [
  { id: "gomme", name: "Gomme", cost: 1, quality: 0, prestige: 0, minLevel: 1, icon: "〰️", minYear: 1950 },
  { id: "nylon", name: "NATO Nylon", cost: 5, quality: 2, prestige: 3, minLevel: 2, icon: "🪢", minYear: 1960 },
  { id: "silicone", name: "Silicone Sport", cost: 10, quality: 4, prestige: 5, minLevel: 3, icon: "💧", minYear: 1975 },
  { id: "cuir", name: "Cuir Veau", cost: 25, quality: 8, prestige: 12, minLevel: 5, icon: "🟤", minYear: 1950 },
  { id: "cuir_cordovan", name: "Cuir Cordovan", cost: 60, quality: 10, prestige: 18, minLevel: 7, icon: "🟫", minYear: 1950 },
  { id: "nato_premium", name: "NATO Premium", cost: 35, quality: 6, prestige: 8, minLevel: 4, icon: "🪢", minYear: 1970 },
  { id: "acier_br", name: "Bracelet Acier", cost: 80, quality: 12, prestige: 25, minLevel: 8, icon: "⛓️", minYear: 1950 },
  { id: "mesh", name: "Bracelet Mesh", cost: 95, quality: 13, prestige: 22, minLevel: 9, icon: "🔗", minYear: 1960 },
  { id: "cuir_croco", name: "Cuir Alligator", cost: 120, quality: 15, prestige: 30, minLevel: 11, icon: "🐊", minYear: 1950 },
  { id: "titane_br", name: "Bracelet Titane", cost: 250, quality: 20, prestige: 38, minLevel: 15, icon: "🔩", minYear: 1970 },
  { id: "caoutchouc", name: "Caoutchouc Luxe", cost: 180, quality: 14, prestige: 28, minLevel: 14, icon: "⬛", minYear: 1980 },
  { id: "or_br", name: "Bracelet Or", cost: 2000, quality: 35, prestige: 70, minLevel: 22, icon: "✨", minYear: 1950 },
  { id: "platine_br", name: "Bracelet Platine", cost: 5000, quality: 50, prestige: 100, minLevel: 32, icon: "💎", minYear: 1950 },
];

const GLASSES = [
  { id: "mineral", name: "Verre Minéral", cost: 3, quality: 2, prestige: 0, minLevel: 1, minYear: 1950 },
  { id: "hardlex", name: "Hardlex", cost: 12, quality: 5, prestige: 5, minLevel: 3, minYear: 1965 },
  { id: "saphir", name: "Saphir", cost: 60, quality: 20, prestige: 25, minLevel: 10, minYear: 1970 },
  { id: "saphir_ar", name: "Saphir AR", cost: 120, quality: 30, prestige: 35, minLevel: 16, minYear: 1985 },
  { id: "saphir_box", name: "Saphir Glace Box", cost: 250, quality: 40, prestige: 50, minLevel: 25, minYear: 1995 },
];

const EXTRAS = [
  { id: "lume", name: "Super-LumiNova", cost: 15, quality: 8, prestige: 5, minLevel: 2, minYear: 1990, complexity: 1 },
  { id: "etanche50", name: "Étanchéité 50m", cost: 10, quality: 5, prestige: 3, minLevel: 1, minYear: 1950, complexity: 1 },
  { id: "etanche200", name: "Étanchéité 200m", cost: 40, quality: 12, prestige: 10, minLevel: 6, minYear: 1960, complexity: 2 },
  { id: "gravure", name: "Gravure Fond", cost: 30, quality: 5, prestige: 10, minLevel: 4, minYear: 1950, complexity: 2 },
  { id: "guilloche", name: "Guillochage Cadran", cost: 150, quality: 18, prestige: 25, minLevel: 10, minYear: 1950, complexity: 5 },
  { id: "squelette", name: "Cadran Squelette", cost: 300, quality: 20, prestige: 35, minLevel: 14, minYear: 1970, complexity: 8 },
  { id: "email", name: "Cadran Émail Grand Feu", cost: 400, quality: 25, prestige: 45, minLevel: 18, minYear: 1950, complexity: 10 },
  { id: "gmt", name: "Fonction GMT", cost: 180, quality: 15, prestige: 20, minLevel: 12, minYear: 1954, complexity: 4 },
  { id: "moonphase", name: "Phase de Lune", cost: 250, quality: 22, prestige: 32, minLevel: 15, minYear: 1950, complexity: 6 },
  { id: "serti", name: "Serti Diamant", cost: 2500, quality: 30, prestige: 90, minLevel: 28, minYear: 1950, complexity: 8 },
  { id: "serti_full", name: "Full Pavé Diamants", cost: 8000, quality: 40, prestige: 150, minLevel: 35, minYear: 1980, complexity: 12 },
  { id: "metiers_art", name: "Métiers d'Art", cost: 5000, quality: 50, prestige: 120, minLevel: 32, minYear: 1990, complexity: 15 },
];

const EMPLOYEES = [
  { id: "apprenti", name: "Apprenti Horloger", cost: 800, salary: 50, productionBonus: 0.05, qualityBonus: 0.02 },
  { id: "horloger", name: "Horloger Qualifié", cost: 2500, salary: 120, productionBonus: 0.12, qualityBonus: 0.08, requires: "apprenti" },
  { id: "master", name: "Maître Horloger", cost: 8000, salary: 300, productionBonus: 0.20, qualityBonus: 0.15, requires: "horloger" },
  { id: "designer", name: "Designer", cost: 3000, salary: 150, prestigeBonus: 0.10, marketingBonus: 0.05 },
  { id: "commercial", name: "Commercial", cost: 2000, salary: 100, salesBonus: 0.15, marketingBonus: 0.08 },
  { id: "comptable", name: "Comptable", cost: 1500, salary: 80, costReduction: 0.05 },
];

const UPGRADE_CATEGORIES = [
  {
    cat: "Bureau", icon: "🏢", upgrades: [
      { id: "bureau_basic", name: "Bureau Standard", cost: 0, dpCost: 0, desc: "Bureau de base", effect: "none", value: 0, owned: true },
      { id: "bureau_wood", name: "Bureau en Bois", cost: 2500, dpCost: 5, desc: "Prestige +3%", effect: "prestige", value: 0.03, requires: "bureau_basic" },
      { id: "bureau_exec", name: "Bureau Executive", cost: 8000, dpCost: 15, desc: "Prestige +8%", effect: "prestige", value: 0.08, requires: "bureau_wood" },
      { id: "bureau_luxury", name: "Bureau de Luxe", cost: 40000, dpCost: 50, desc: "Prestige +15%, Marketing +5%", effect: "prestige_marketing", value: { p: 0.15, m: 0.05 }, requires: "bureau_exec" },
      { id: "plante", name: "Plantes d'Intérieur", cost: 300, dpCost: 2, desc: "Moral +2%", effect: "quality", value: 0.02 },
      { id: "tableau", name: "Tableaux d'Art", cost: 5000, dpCost: 10, desc: "Prestige +5%", effect: "prestige", value: 0.05 },
      { id: "bibliotheque", name: "Bibliothèque", cost: 3500, dpCost: 8, desc: "XP +8%", effect: "xp_bonus", value: 0.08 },
      { id: "coffre", name: "Coffre-Fort", cost: 10000, dpCost: 20, desc: "Protection Capital", effect: "none", value: 0 },
      { id: "aquarium", name: "Aquarium de Luxe", cost: 15000, dpCost: 25, desc: "Prestige +6%", effect: "prestige", value: 0.06 },
    ]
  },
  {
    cat: "Atelier", icon: "🔧", upgrades: [
      { id: "etabli", name: "Établi de Précision", cost: 1200, dpCost: 5, desc: "Défauts -10%", effect: "defect", value: 0.10 },
      { id: "etabli2", name: "Établi Horloger Pro", cost: 6000, dpCost: 15, desc: "Défauts -20%", effect: "defect", value: 0.20, requires: "etabli" },
      { id: "loupe", name: "Loupe Binoculaire", cost: 2500, dpCost: 8, desc: "Qualité +5%", effect: "quality", value: 0.05 },
      { id: "loupe2", name: "Microscope Stéréo", cost: 12000, dpCost: 25, desc: "Qualité +10%", effect: "quality", value: 0.10, requires: "loupe" },
      { id: "outils", name: "Outils Bergeon", cost: 1000, dpCost: 5, desc: "Coûts -5%", effect: "cost_reduction", value: 0.05 },
      { id: "outils2", name: "Outillage Complet", cost: 5000, dpCost: 12, desc: "Coûts -8%", effect: "cost_reduction", value: 0.08, requires: "outils" },
      { id: "tour", name: "Tour Horloger", cost: 7000, dpCost: 18, desc: "Qualité +8%, Volume +20", effect: "quality_volume", value: { q: 0.08, v: 20 } },
      { id: "fraiseuse", name: "Fraiseuse CNC", cost: 18000, dpCost: 40, desc: "Volume +80, Défauts -5%", effect: "volume_defect", value: { vol: 80, def: 0.05 } },
      { id: "laser", name: "Graveur Laser", cost: 25000, dpCost: 55, desc: "Qualité +12%", effect: "quality", value: 0.12 },
    ]
  },
  {
    cat: "Production", icon: "🏭", upgrades: [
      { id: "cnc_mini", name: "CNC Compacte", cost: 5000, dpCost: 15, desc: "Volume max +50", effect: "volume_bonus", value: 50 },
      { id: "cnc", name: "CNC Industrielle", cost: 25000, dpCost: 45, desc: "Volume max +200", effect: "volume_bonus", value: 200, requires: "cnc_mini" },
      { id: "controle", name: "Contrôle Qualité", cost: 3500, dpCost: 10, desc: "Qualité +8%", effect: "quality", value: 0.08 },
      { id: "3dprint", name: "Impression 3D", cost: 8000, dpCost: 20, desc: "Coûts -5%", effect: "cost_reduction", value: 0.05 },
      { id: "labo", name: "Labo Métaux", cost: 35000, dpCost: 60, desc: "Prestige +10%", effect: "prestige", value: 0.10 },
      { id: "robot", name: "Bras Robotisé", cost: 80000, dpCost: 120, desc: "Volume +500, Défauts -10%", effect: "volume_defect", value: { vol: 500, def: 0.10 } },
      { id: "four", name: "Four Céramique", cost: 12000, dpCost: 30, desc: "Qualité +6%", effect: "quality", value: 0.06 },
      { id: "polisseuse", name: "Polisseuse Auto", cost: 10000, dpCost: 25, desc: "Qualité +7%, Prestige +3%", effect: "quality_prestige", value: { q: 0.07, p: 0.03 } },
      { id: "assemblage_auto", name: "Chaîne Assemblage", cost: 120000, dpCost: 180, desc: "Volume +1000", effect: "volume_bonus", value: 1000 },
    ]
  },
  {
    cat: "Marketing", icon: "📢", upgrades: [
      { id: "site_web", name: "Site Vitrine", cost: 800, dpCost: 3, desc: "Visibilité +10%", effect: "marketing", value: 0.10 },
      { id: "insta", name: "Instagram", cost: 2000, dpCost: 8, desc: "Visibilité +12%", effect: "marketing", value: 0.12, requires: "site_web" },
      { id: "magazine", name: "Pub Magazine", cost: 8000, dpCost: 20, desc: "Prestige +8%", effect: "prestige", value: 0.08 },
      { id: "influenceur", name: "Influenceur", cost: 20000, dpCost: 40, desc: "Visibilité +20%", effect: "marketing", value: 0.20, requires: "insta" },
      { id: "marketing_dir", name: "Dir. Marketing", cost: 60000, dpCost: 100, desc: "Visibilité +25%", effect: "marketing", value: 0.25 },
      { id: "salon", name: "Watches & Wonders", cost: 150000, dpCost: 200, desc: "Prestige +20%, Visibilité +15%", effect: "prestige_marketing", value: { p: 0.20, m: 0.15 } },
      { id: "tv", name: "Publicité TV", cost: 45000, dpCost: 70, desc: "Marketing +18%", effect: "marketing", value: 0.18 },
      { id: "sponsoring", name: "Sponsoring Sport", cost: 70000, dpCost: 110, desc: "Prestige +12%, Marketing +10%", effect: "prestige_marketing", value: { p: 0.12, m: 0.10 } },
    ]
  },
  {
    cat: "Expertise", icon: "👨‍🔧", upgrades: [
      { id: "formation", name: "Formation", cost: 1800, dpCost: 5, desc: "XP +10%", effect: "xp_bonus", value: 0.10 },
      { id: "cert_cosc", name: "Certif COSC", cost: 40000, dpCost: 80, desc: "Prestige +15%, Qualité +8%", effect: "quality_prestige", value: { q: 0.08, p: 0.15 } },
      { id: "cert_geneve", name: "Poinçon Genève", cost: 180000, dpCost: 250, desc: "Prestige +25%", effect: "prestige", value: 0.25, requires: "cert_cosc" },
      { id: "r_et_d", name: "R&D", cost: 90000, dpCost: 150, desc: "Qualité +15%, XP +20%", effect: "quality_xp", value: { q: 0.15, x: 0.20 } },
      { id: "brevets", name: "Dépôt Brevets", cost: 60000, dpCost: 100, desc: "Prestige +18%", effect: "prestige", value: 0.18 },
      { id: "partenariats", name: "Partenariats", cost: 100000, dpCost: 180, desc: "Marketing +15%", effect: "marketing", value: 0.15 },
    ]
  },
];

const COMPETITORS = [
  { name: "ChroniX", tier: "budget", icon: "🔵", baseQuality: 8, basePrestige: 5, aggressivity: 0.8, growth: 1.02, color: "#4a90d9", launchFreq: 0.6, stockPrice: 10, shares: 1000000, marketCap: 10000000, specialty: "Volume & prix bas", desc: "Inonde le marché de montres pas chères" },
  { name: "Steelmark", tier: "mid", icon: "⚪", baseQuality: 25, basePrestige: 25, aggressivity: 1.0, growth: 1.03, color: "#94a3b8", launchFreq: 0.5, stockPrice: 25, shares: 800000, marketCap: 20000000, specialty: "Tool watches robustes", desc: "Spécialiste des montres sportives en acier" },
  { name: "Maison Vaucher", tier: "premium", icon: "🟡", baseQuality: 55, basePrestige: 60, aggressivity: 1.1, growth: 1.025, color: "#d4a030", launchFreq: 0.4, stockPrice: 50, shares: 500000, marketCap: 25000000, specialty: "Design & élégance", desc: "Maison de design horloger raffiné" },
  { name: "Atelier Genève", tier: "luxe", icon: "🟠", baseQuality: 100, basePrestige: 110, aggressivity: 1.2, growth: 1.02, color: "#e8855a", launchFreq: 0.3, stockPrice: 120, shares: 300000, marketCap: 36000000, specialty: "Complications mécaniques", desc: "Maître des complications haute horlogerie" },
  { name: "Haute Temps SA", tier: "prestige", icon: "🔴", baseQuality: 180, basePrestige: 200, aggressivity: 1.3, growth: 1.015, color: "#c0392b", launchFreq: 0.25, stockPrice: 200, shares: 200000, marketCap: 40000000, specialty: "Ultra-luxe & métiers d'art", desc: "Le sommet absolu du prestige horloger" },
];

// ─── MARKETING CAMPAIGNS ─────────────────────────────────────────────────
const MARKETING_CAMPAIGNS = [
  { id: "social", name: "Réseaux Sociaux", icon: "📱", cost: 500, duration: 30, demandBoost: 0.10, prestigeBoost: 0, fanBoost: 50, minLevel: 1, description: "Augmente la demande de 10% pendant 30 jours" },
  { id: "tv", name: "Publicité TV", icon: "📺", cost: 2000, duration: 60, demandBoost: 0.25, prestigeBoost: 0.05, fanBoost: 150, minLevel: 5, description: "Augmente la demande de 25% et prestige +5% pendant 60 jours" },
  { id: "magazine", name: "Magazine Luxe", icon: "📰", cost: 5000, duration: 90, demandBoost: 0.05, prestigeBoost: 0.15, fanBoost: 200, minLevel: 8, description: "Augmente le prestige de 15% pendant 90 jours" },
  { id: "influencer", name: "Influenceur", icon: "🌟", cost: 8000, duration: 45, demandBoost: 0.40, prestigeBoost: 0.02, fanBoost: 400, minLevel: 10, description: "Augmente la demande de 40% pendant 45 jours" },
  { id: "cinema", name: "Placement Cinéma", icon: "🎬", cost: 15000, duration: 120, demandBoost: 0.20, prestigeBoost: 0.20, fanBoost: 600, minLevel: 14, description: "Sponsoring cinéma : demande +20%, prestige +20% pendant 120 jours" },
  { id: "heritage", name: "Campagne Héritage", icon: "🏛️", cost: 25000, duration: 180, demandBoost: 0.10, prestigeBoost: 0.30, fanBoost: 1000, minLevel: 20, description: "\"Gardez-la pour vos enfants\" : prestige +30% pendant 180 jours" },
  { id: "airport", name: "Publicité Aéroports", icon: "✈️", cost: 12000, duration: 90, demandBoost: 0.30, prestigeBoost: 0.10, fanBoost: 350, minLevel: 12, description: "Touche les voyageurs d'affaires : demande +30%, prestige +10%" },
  { id: "regatta", name: "Sponsoring Régate", icon: "⛵", cost: 20000, duration: 60, demandBoost: 0.15, prestigeBoost: 0.25, fanBoost: 500, minLevel: 16, description: "Pour les montres de yachting : prestige +25%" },
];

// ─── MISSIONS / CHALLENGES ───────────────────────────────────────────────
const MISSIONS = [
  { id: "first_watch", name: "Premier Pas", icon: "👶", desc: "Lancez votre première montre sur le marché", reward: { money: 2000, xp: 100 }, check: (state: any) => state.history.length >= 1 },
  { id: "sold_out", name: "Sold Out !", icon: "🔥", desc: "Vendez 100% d'une collection", reward: { money: 5000, xp: 300, fans: 200 }, check: (state: any) => state.history.some((h: any) => h.soldPct >= 100) },
  { id: "reach_level5", name: "Compagnon", icon: "🎓", desc: "Atteignez le niveau 5", reward: { money: 3000, devPoints: 10 }, check: (state: any) => state.playerLevel >= 5 },
  { id: "reach_level10", name: "Artisan Confirmé", icon: "🏅", desc: "Atteignez le niveau 10", reward: { money: 10000, devPoints: 25 }, check: (state: any) => state.playerLevel >= 10 },
  { id: "reach_level20", name: "Maître Horloger", icon: "👑", desc: "Atteignez le niveau 20", reward: { money: 50000, devPoints: 50 }, check: (state: any) => state.playerLevel >= 20 },
  { id: "hire3", name: "Chef d'Équipe", icon: "👥", desc: "Recrutez 3 employés", reward: { money: 5000, xp: 200 }, check: (state: any) => state.employees.length >= 3 },
  { id: "tourbillon", name: "Le Graal", icon: "🌀", desc: "Créez une montre avec un Tourbillon", reward: { money: 20000, xp: 1000, fans: 500 }, check: (state: any) => state.history.some((h: any) => h.movementId === "tourbillon" || h.movementId === "grand_comp") },
  { id: "profit50k", name: "La Fortune", icon: "💰", desc: "Accumulez 50 000€ de capital", reward: { xp: 500, fans: 100 }, check: (state: any) => state.money >= 50000 },
  { id: "profit500k", name: "Millionnaire", icon: "🤑", desc: "Accumulez 500 000€ de capital", reward: { xp: 2000, fans: 500, devPoints: 30 }, check: (state: any) => state.money >= 500000 },
  { id: "fans1000", name: "Communauté", icon: "⭐", desc: "Atteignez 1 000 fans", reward: { money: 8000, xp: 400 }, check: (state: any) => state.fanCount >= 1000 },
  { id: "fans5000", name: "Phénomène", icon: "🌟", desc: "Atteignez 5 000 fans", reward: { money: 25000, xp: 1000 }, check: (state: any) => state.fanCount >= 5000 },
  { id: "five_products", name: "Collection", icon: "📦", desc: "Lancez 5 montres différentes", reward: { money: 8000, devPoints: 15 }, check: (state: any) => state.history.length >= 5 },
  { id: "ten_products", name: "Catalogue", icon: "📚", desc: "Lancez 10 montres différentes", reward: { money: 20000, devPoints: 30 }, check: (state: any) => state.history.length >= 10 },
  { id: "upgrade5", name: "Investisseur", icon: "🔧", desc: "Achetez 5 améliorations", reward: { money: 3000, xp: 150 }, check: (state: any) => state.owned.length >= 6 },
  { id: "upgrade15", name: "Manufacture", icon: "🏭", desc: "Achetez 15 améliorations", reward: { money: 15000, xp: 500, devPoints: 20 }, check: (state: any) => state.owned.length >= 16 },
  { id: "merger", name: "Magnat", icon: "🤝", desc: "Fusionnez avec un concurrent", reward: { money: 50000, xp: 2000, fans: 1000 }, check: (state: any) => state.completedMergers > 0 },
  { id: "gold_watch", name: "Bling Bling", icon: "✨", desc: "Créez une montre en Or", reward: { money: 5000, xp: 300 }, check: (state: any) => state.history.some((h: any) => h.caseId === "or_jaune" || h.caseId === "or_rose") },
  { id: "reputation90", name: "Légende Vivante", icon: "🏆", desc: "Atteignez 90 de réputation", reward: { money: 30000, xp: 1500, fans: 800 }, check: (state: any) => state.brandReputation >= 90 },
  { id: "survive70s", name: "Survivant", icon: "💪", desc: "Survivez à la crise du Quartz (années 70)", reward: { money: 15000, xp: 800 }, check: (state: any) => state.currentYear >= 1980 && state.money > 0 },
  { id: "campaign3", name: "Marketeur", icon: "📢", desc: "Lancez 3 campagnes marketing", reward: { money: 5000, fans: 300 }, check: (state: any) => state.totalCampaigns >= 3 },
];

// ─── HISTORICAL EVENTS ───────────────────────────────────────────────────
const HISTORICAL_EVENTS = [
  { year: 1950, name: "Guerre de Corée", icon: "⚔️", desc: "Forte demande de montres militaires robustes", duration: 3, effects: { militaryDemand: 1.5, qualityBonus: 0.1 }, color: "red" },
  { year: 1957, name: "Course à l'Espace", icon: "🚀", desc: "Les chronographes sont en forte demande pour la NASA", duration: 5, effects: { chronoDemand: 1.8, prestigeBonus: 0.15 }, color: "blue" },
  { year: 1965, name: "Spot TV Couleur", icon: "📺", desc: "La publicité TV devient accessible, marketing plus efficace", duration: 999, effects: { marketingBonus: 0.10 }, color: "purple" },
  { year: 1969, name: "Homme sur la Lune", icon: "🌙", desc: "Un chronographe au poignet d'un astronaute ! Prestige spatial.", duration: 3, effects: { prestigeBonus: 0.25, chronoDemand: 2.0 }, color: "indigo" },
  { year: 1973, name: "Crise du Quartz", icon: "⚡", desc: "Les montres Quartz japonaises inondent le marché. Prix bas = danger !", duration: 8, effects: { quartzDemand: 2.5, mecaDemand: 0.4, costIncrease: 0.15 }, color: "yellow" },
  { year: 1980, name: "Boom de Wall Street", icon: "📈", desc: "Explosion des ventes de montres en Or pour les traders.", duration: 5, effects: { goldDemand: 2.0, luxuryBonus: 0.20 }, color: "amber" },
  { year: 1985, name: "Renaissance Mécanique", icon: "⚙️", desc: "Retour de la mécanique de luxe. Les collectionneurs sont de retour.", duration: 999, effects: { mecaDemand: 1.5, prestigeBonus: 0.10 }, color: "emerald" },
  { year: 1995, name: "Internet & E-Commerce", icon: "💻", desc: "Nouvelle boutique en ligne ! Marketing +20%", duration: 999, effects: { marketingBonus: 0.20, salesBonus: 0.15 }, color: "cyan" },
  { year: 2000, name: "Bulle Internet", icon: "💥", desc: "L'éclatement de la bulle réduit les dépenses de luxe.", duration: 3, effects: { demandReduction: 0.25, costReduction: 0.10 }, color: "red" },
  { year: 2005, name: "Mode Oversized", icon: "⬛", desc: "Les gros boîtiers (>42mm) deviennent tendance.", duration: 8, effects: { bigCaseDemand: 1.5, prestigeBonus: 0.05 }, color: "slate" },
  { year: 2008, name: "Crise Financière", icon: "📉", desc: "Les ventes de luxe s'effondrent de 40%.", duration: 3, effects: { demandReduction: 0.40, costIncrease: 0.10 }, color: "red" },
  { year: 2014, name: "Smartwatch Révolution", icon: "⌚", desc: "L'arrivée de la smartwatch menace l'entrée de gamme.", duration: 999, effects: { budgetDemand: 0.5, luxuryBonus: 0.15 }, color: "sky" },
  { year: 2015, name: "Néo-Vintage", icon: "🕰️", desc: "Les rééditions de modèles vintage se vendent comme des pains.", duration: 10, effects: { relaunchBonus: 1.5, prestigeBonus: 0.10 }, color: "amber" },
  { year: 2020, name: "Pandémie Mondiale", icon: "🦠", desc: "Les ventes physiques s'effondrent. E-commerce essentiel.", duration: 2, effects: { demandReduction: 0.30, onlineBonus: 0.50 }, color: "red" },
  { year: 2022, name: "Boom Crypto & Luxe", icon: "🪙", desc: "Les nouveaux riches achètent du luxe. Forte demande.", duration: 3, effects: { luxuryBonus: 0.30, goldDemand: 1.5 }, color: "green" },
];

// ─── HELPER FUNCTIONS ───────────────────────────────────────────────────────

function fmt(n: number) { return n.toLocaleString("fr-FR", { maximumFractionDigits: 0 }); }

function getTitle(level: number) {
  if (level >= 35) return "Légende";
  if (level >= 28) return "Grand Maître";
  if (level >= 20) return "Maître";
  if (level >= 14) return "Expert";
  if (level >= 8) return "Artisan";
  if (level >= 4) return "Compagnon";
  return "Apprenti";
}

function getXpForLevel(lvl: number) {
  if (lvl <= 1) return 0;
  return Math.round(40 * Math.pow(lvl, 1.65));
}

function formatDate(date: Date): string {
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// ─── MAIN ───────────────────────────────────────────────────────────────────

type TimeSpeed = "slow" | "normal" | "fast";
type Screen = "bureau" | "atelier" | "equipe" | "marche" | "historique" | "upgrades" | "marketing" | "anciens_projets" | "sav" | "trading" | "missions";

export default function WatchTycoon() {
  // ─── GAME STATE ─────────────────────────────────────────────────────────
  const [gameStarted, setGameStarted] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [founderName, setFounderName] = useState("");
  const [showTutorial, setShowTutorial] = useState(true);
  const [guideTip, setGuideTip] = useState<string | null>(null);
  const [guideTipEmoji, setGuideTipEmoji] = useState("💡");
  const [shownTips, setShownTips] = useState<string[]>([]);
  const [previousLevel, setPreviousLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const [money, setMoney] = useState(10000);
  const [xp, setXp] = useState(0);
  const [devPoints, setDevPoints] = useState(0); // Points de développement
  const [owned, setOwned] = useState<string[]>(["bureau_basic"]);
  const [screen, setScreen] = useState<Screen>("bureau");
  const [history, setHistory] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date(1950, 0, 1));
  const [daysPassed, setDaysPassed] = useState(0);

  // ─── TIME SYSTEM ────────────────────────────────────────────────────────
  const [timeSpeed, setTimeSpeed] = useState<TimeSpeed>("normal");
  const [isPaused, setIsPaused] = useState(false);

  // ─── ATELIER DÉTAILLÉ ───────────────────────────────────────────────────
  const [atelierStep, setAtelierStep] = useState(0); // Étape de création
  const [selMov, setSelMov] = useState("meca_simple");
  const [selHands, setSelHands] = useState("baton");
  const [selCase, setSelCase] = useState("acier");
  const [selCaseShape, setSelCaseShape] = useState("round"); // Nouvelle: forme du boîtier
  const [selCaseQuality, setSelCaseQuality] = useState("standard");
  const [selGlass, setSelGlass] = useState("mineral");
  const [selCrown, setSelCrown] = useState("simple");
  const [selBra, setSelBra] = useState("cuir");
  const [selLogo, setSelLogo] = useState("simple");
  const [selDialColor, setSelDialColor] = useState("noir");
  const [selDialText, setSelDialText] = useState(""); // Nouvelle: texte personnalisé sur le cadran
  const [selLED, setSelLED] = useState("none"); // Nouvelle: option LED
  const [selCollectionStyle, setSelCollectionStyle] = useState("classic");
  const [selExtras, setSelExtras] = useState<string[]>([]);
  const [colName, setColName] = useState("");
  const [volume, setVolume] = useState(30);
  const [price, setPrice] = useState("");
  const [withAd, setWithAd] = useState(false);
  const [projectsInDev, setProjectsInDev] = useState<any[]>([]); // Projets en développement (temps de conception)
  const [projectsInProduction, setProjectsInProduction] = useState<any[]>([]); // Projets en fabrication
  const [projectsInBeta, setProjectsInBeta] = useState<any[]>([]); // Projets en phase de bêta-test
  const [productsOnSale, setProductsOnSale] = useState<any[]>([]); // Produits en vente
  const [saleResults, setSaleResults] = useState<any[]>([]); // Résultats de vente à afficher

  // ─── SAV & REPAIRS ──────────────────────────────────────────────────────
  const [repairQueue, setRepairQueue] = useState<any[]>([]); // File d'attente des réparations
  const [savStats, setSavStats] = useState({ totalRepairs: 0, totalRevenue: 0, satisfaction: 100 });

  // ─── MATERIALS TRADING ──────────────────────────────────────────────────
  const [materials, setMaterials] = useState({
    steel: { owned: 0, price: 50 },
    gold: { owned: 0, price: 900 },
    titanium: { owned: 0, price: 200 },
    ceramics: { owned: 0, price: 400 },
    leather: { owned: 0, price: 25 },
  });
  const [lastMaterialPriceUpdate, setLastMaterialPriceUpdate] = useState(0);

  // ─── MARKET EVENTS ──────────────────────────────────────────────────────
  const [marketEvents, setMarketEvents] = useState<any[]>([]);
  const [lastWeeklyUpdate, setLastWeeklyUpdate] = useState(0);

  // ─── EMPLOYEES & SALARIES ───────────────────────────────────────────────
  const [employees, setEmployees] = useState<any[]>([]);
  const [lastSalaryMonth, setLastSalaryMonth] = useState(-1);
  const [lastTaxMonth, setLastTaxMonth] = useState(-1);

  // ─── COMPETITORS & MARKET ───────────────────────────────────────────────
  const [competitorProducts, setCompetitorProducts] = useState<any[]>([]);
  const [stocks, setStocks] = useState<any>({});
  const [competitorData, setCompetitorData] = useState<any[]>([]);
  const [stockPriceHistory, setStockPriceHistory] = useState<any>({}); // Historique des prix
  const [stockNews, setStockNews] = useState<any[]>([]); // Nouvelles du marché

  // ─── NOTIFICATIONS ──────────────────────────────────────────────────────
  const [lossNotifications, setLossNotifications] = useState<any[]>([]); // Notifications de pertes

  // ─── BRAND REPUTATION ───────────────────────────────────────────────────
  const [brandReputation, setBrandReputation] = useState(50);

  // ─── ACTIVE MARKETING CAMPAIGNS ────────────────────────────────────────
  const [activeCampaigns, setActiveCampaigns] = useState<any[]>([]);
  const [totalMarketingSpent, setTotalMarketingSpent] = useState(0);

  // ─── MISSIONS / CHALLENGES ─────────────────────────────────────────────
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [missionNotif, setMissionNotif] = useState<string | null>(null);

  // ─── HISTORICAL EVENTS ─────────────────────────────────────────────────
  const [activeHistoricalEvent, setActiveHistoricalEvent] = useState<any | null>(null);
  const [lastHistoricalEventYear, setLastHistoricalEventYear] = useState(0);
  const [eventPopup, setEventPopup] = useState<any | null>(null);
  const [choiceEvent, setChoiceEvent] = useState<any | null>(null);

  // ─── FAN SYSTEM ─────────────────────────────────────────────────────────
  const [fanCount, setFanCount] = useState(0);
  const [productHistory, setProductHistory] = useState<any[]>([]); // Historique des produits pour détecter répétition
  const [completedMergers, setCompletedMergers] = useState(0);
  const [totalCampaigns, setTotalCampaigns] = useState(0);

  // ─── HELPER: NOTIFICATION DE PERTE ─────────────────────────────────────
  const addLossNotification = useCallback((amount: number, reason: string) => {
    const id = `${Date.now()}_${Math.random()}`;
    setLossNotifications(prev => [...prev, { id, amount, reason, timestamp: Date.now() }]);
    
    // Auto-suppression après 5 secondes
    setTimeout(() => {
      setLossNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  }, []);

  // ─── LAUNCH MARKETING CAMPAIGN ─────────────────────────────────────────
  const launchCampaign = useCallback((campaignId: string) => {
    const campaign = MARKETING_CAMPAIGNS.find(c => c.id === campaignId);
    if (!campaign) return;
    if (money < campaign.cost) return alert("Budget insuffisant !");
    if (activeCampaigns.some(c => c.id === campaignId)) return alert("Cette campagne est déjà active !");
    
    setMoney(prev => prev - campaign.cost);
    addLossNotification(campaign.cost, `📢 Campagne: ${campaign.name}`);
    setTotalMarketingSpent(prev => prev + campaign.cost);
    setTotalCampaigns(prev => prev + 1);
    setFanCount(prev => prev + campaign.fanBoost);
    
    setActiveCampaigns(prev => [...prev, {
      ...campaign,
      daysLeft: campaign.duration,
      startDate: new Date(currentDate),
    }]);
  }, [money, activeCampaigns, currentDate, addLossNotification]);

  // ─── DAILY CAMPAIGN PROCESSING ─────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    setActiveCampaigns(prev => {
      const remaining = prev.map(c => ({ ...c, daysLeft: c.daysLeft - 1 })).filter(c => c.daysLeft > 0);
      return remaining;
    });
  }, [daysPassed, gameStarted]);

  // ─── CAMPAIGN BONUSES (computed) ───────────────────────────────────────
  const campaignBonuses = useMemo(() => {
    let demand = 0, prestige = 0;
    activeCampaigns.forEach(c => {
      demand += c.demandBoost || 0;
      prestige += c.prestigeBoost || 0;
    });
    return { demand, prestige };
  }, [activeCampaigns]);

  // ─── HISTORICAL EVENTS SYSTEM ──────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    const year = currentDate.getFullYear();
    
    if (year === lastHistoricalEventYear) return;
    
    const event = HISTORICAL_EVENTS.find(e => e.year === year);
    if (event && !activeHistoricalEvent?.name?.includes(event.name)) {
      setActiveHistoricalEvent({ ...event, expiryYear: year + event.duration });
      setLastHistoricalEventYear(year);
      setEventPopup(event);
      setIsPaused(true); // Pause le jeu pour l'événement
      
      // Notification
      setStockNews(prev => [{
        id: `hist_${Date.now()}`,
        company: "📅 Événement Historique",
        message: `${event.icon} ${event.name} : ${event.desc}`,
        type: 'info',
        time: new Date(currentDate),
      }, ...prev].slice(0, 15));
    }
    
    // Expiration d'événement historique
    if (activeHistoricalEvent && year >= activeHistoricalEvent.expiryYear) {
      setActiveHistoricalEvent(null);
    }
  }, [currentDate, gameStarted, lastHistoricalEventYear, activeHistoricalEvent]);

  // ─── MISSIONS CHECKER ──────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    // Compute level inline to avoid forward reference
    let lvl = 1;
    while (getXpForLevel(lvl + 1) <= xp) lvl++;
    
    const state = {
      money, history, playerLevel: lvl, employees, owned, fanCount,
      brandReputation, completedMergers, totalCampaigns,
      currentYear: currentDate.getFullYear(),
    };
    
    MISSIONS.forEach(mission => {
      if (completedMissions.includes(mission.id)) return;
      if (mission.check(state)) {
        setCompletedMissions(prev => [...prev, mission.id]);
        
        // Give rewards
        if (mission.reward.money) setMoney(m => m + mission.reward.money);
        if (mission.reward.xp) setXp(x => x + mission.reward.xp);
        if (mission.reward.fans) setFanCount(f => f + (mission.reward as any).fans);
        if (mission.reward.devPoints) setDevPoints(dp => dp + (mission.reward as any).devPoints);
        
        setMissionNotif(`🏆 Mission "${mission.name}" complétée ! ${mission.reward.money ? `+${fmt(mission.reward.money)}€` : ''} ${mission.reward.xp ? `+${mission.reward.xp} XP` : ''}`);
        
        setTimeout(() => setMissionNotif(null), 5000);
      }
    });
  }, [daysPassed, gameStarted, money, xp, history, employees, owned, fanCount, brandReputation, completedMissions, completedMergers, totalCampaigns, currentDate]);

  // ─── INIT COMPETITORS ───────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    const initialStocks: any = {};
    const initialCompData: any[] = [];
    const initialHistory: any = {};
    
    COMPETITORS.forEach(comp => {
      initialStocks[comp.name] = { shares: 0, avgPrice: 0 };
      initialCompData.push({
        name: comp.name,
        stockPrice: comp.stockPrice,
        totalShares: comp.shares,
        marketCap: comp.marketCap,
        growth: comp.growth,
        color: comp.color,
        priceChange: 0,
        priceChangePct: 0,
      });
      initialHistory[comp.name] = {
        previousPrice: comp.stockPrice,
        priceChange: 0,
        priceChangePct: 0,
      };
    });
    
    // Ajouter l'entreprise du joueur
    if (companyName) {
      initialCompData.push({
        name: companyName,
        stockPrice: 10, // Prix initial
        totalShares: 1000000, // Actions totales
        marketCap: 10000000,
        growth: 1.02,
        color: "#10b981", // Vert pour le joueur
        priceChange: 0,
        priceChangePct: 0,
        isPlayer: true,
      });
      initialHistory[companyName] = {
        previousPrice: 10,
        priceChange: 0,
        priceChangePct: 0,
      };
    }
    
    setStocks(initialStocks);
    setCompetitorData(initialCompData);
    setStockPriceHistory(initialHistory);
  }, [gameStarted]);

  // ─── TIME PROGRESSION ───────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted || isPaused) return;

    let interval: any;
    const speeds = { slow: 2000, normal: 1000, fast: 300 };

    interval = setInterval(() => {
      setDaysPassed(prev => prev + 1);
      setCurrentDate(prev => {
        const d = new Date(prev);
        d.setDate(d.getDate() + 1);
        return d;
      });
    }, speeds[timeSpeed]);

    return () => clearInterval(interval);
  }, [gameStarted, isPaused, timeSpeed]);

  // ─── MONTHLY PAYMENTS (SALAIRES & IMPÔTS) ───────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    const currentMonth = currentDate.getMonth() + currentDate.getFullYear() * 12;

    // Salaires
    if (currentMonth !== lastSalaryMonth) {
      const totalSalaries = employees.reduce((sum, emp) => {
        const empData = EMPLOYEES.find(e => e.id === emp.id);
        return sum + (empData?.salary || 0);
      }, 0);
      if (totalSalaries > 0) {
        setMoney(prev => prev - totalSalaries);
        addLossNotification(totalSalaries, "💼 Salaires mensuels");
        setLastSalaryMonth(currentMonth);
      }
    }

    // Impôts (5% du capital si > 50000)
    if (currentMonth !== lastTaxMonth) {
      if (money > 50000) {
        const tax = Math.floor(money * 0.05);
        setMoney(prev => prev - tax);
        addLossNotification(tax, "🏛️ Impôts (5% du capital)");
      }
      setLastTaxMonth(currentMonth);
    }
  }, [currentDate, gameStarted]);

  // ─── WEEKLY STOCK PRICE FLUCTUATION + EVENTS ────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    // Calculer le numéro de semaine
    const currentWeek = Math.floor(daysPassed / 7);
    
    // Ne mettre à jour que si on a changé de semaine
    if (currentWeek === lastWeeklyUpdate) return;
    
    setLastWeeklyUpdate(currentWeek);
    
    // 🎯 GÉNÉRATION D'ÉVÉNEMENTS DE MARCHÉ
    if (Math.random() < 0.4) { // 40% de chance d'événement chaque semaine
      const eventTypes = [
        { type: 'crisis', message: '📉 Crise économique mondiale', impact: -0.15, sector: 'all' },
        { type: 'boom', message: '📈 Boom du marché du luxe', impact: 0.12, sector: 'luxury' },
        { type: 'tech', message: '💡 Innovation technologique horlogère', impact: 0.08, sector: 'tech' },
        { type: 'scandal', message: '⚠️ Scandale dans l\'industrie', impact: -0.10, sector: 'random' },
        { type: 'award', message: '🏆 Prix d\'excellence horlogère', impact: 0.15, sector: 'prestige' },
        { type: 'raw', message: '🔧 Pénurie de matières premières', impact: -0.08, sector: 'all' },
        { type: 'expo', message: '🌟 Salon international réussi', impact: 0.10, sector: 'all' },
        { type: 'trend_minimal', message: '🎯 Tendance montres minimalistes', impact: 0.05, sector: 'all' },
        { type: 'collector', message: '🎩 Vague de collectionneurs', impact: 0.12, sector: 'prestige' },
        { type: 'discovery', message: '⛏️ Découverte d\'une mine d\'or', impact: -0.05, sector: 'all' },
        { type: 'regulation', message: '📋 Nouvelle réglementation Swiss Made', impact: 0.03, sector: 'prestige' },
        { type: 'celebrity', message: '🌟 Une célébrité porte une montre de luxe', impact: 0.10, sector: 'luxury' },
      ];
      
      const event = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      setMarketEvents(prev => [{ ...event, id: Date.now(), week: currentWeek }, ...prev].slice(0, 8));
      
      // 🎲 ÉVÉNEMENTS SPÉCIAUX JOUEUR (rares)
      if (Math.random() < 0.15 && history.length > 0) {
        const playerEvents = [
          { 
            cond: true,
            action: () => {
              const bonus = Math.round(money * 0.05);
              setMoney(m => m + bonus);
              setFanCount(f => f + 100);
              setStockNews(prev => [{ id: `pe_${Date.now()}`, company: companyName, message: `🏆 ${companyName} remporte un prix d'horlogerie ! +${fmt(bonus)}€ +100 fans`, type: 'success', time: new Date(currentDate) }, ...prev].slice(0, 15));
            }
          },
          {
            cond: money > 5000,
            action: () => {
              const loss = Math.round(Math.min(money * 0.08, 5000));
              setMoney(m => m - loss);
              addLossNotification(loss, "🔥 Incident à l'atelier ! Réparations urgentes");
              setStockNews(prev => [{ id: `pe_${Date.now()}`, company: companyName, message: `🔥 Incident mineur à l'atelier de ${companyName}. Coût : -${fmt(loss)}€`, type: 'danger', time: new Date(currentDate) }, ...prev].slice(0, 15));
            }
          },
          {
            cond: history.length >= 3,
            action: () => {
              const bonus = Math.round(1000 + Math.random() * 5000);
              setMoney(m => m + bonus);
              setBrandReputation(r => Math.min(100, r + 3));
              setStockNews(prev => [{ id: `pe_${Date.now()}`, company: companyName, message: `🎩 Un collectionneur achète un ancien modèle de ${companyName} aux enchères ! +${fmt(bonus)}€`, type: 'success', time: new Date(currentDate) }, ...prev].slice(0, 15));
            }
          },
          {
            cond: employees.length >= 2,
            action: () => {
              setFanCount(f => f + 50);
              setBrandReputation(r => Math.min(100, r + 2));
              setStockNews(prev => [{ id: `pe_${Date.now()}`, company: companyName, message: `📰 Article élogieux sur ${companyName} dans la presse spécialisée ! +50 fans`, type: 'info', time: new Date(currentDate) }, ...prev].slice(0, 15));
            }
          },
        ];
        
        const eligible = playerEvents.filter(e => e.cond);
        if (eligible.length > 0) {
          eligible[Math.floor(Math.random() * eligible.length)].action();
        }
      }
      
      // 🎭 NARRATIVE CHOICE EVENTS (rare, ~5% per week)
      if (Math.random() < 0.05 && daysPassed > 14 && !choiceEvent) {
        const choiceEvents = [
          {
            cond: money > 5000,
            title: "🎩 Un collectionneur mystérieux",
            desc: "Un riche collectionneur vous propose un contrat exclusif : produire 5 montres uniques pour lui. C'est prestigieux mais ça bloque votre atelier.",
            icon: "🎩",
            choices: [
              { label: "Accepter (prestige +8, +3000€)", action: () => { setBrandReputation(r => Math.min(100, r + 8)); setMoney(m => m + 3000); setFanCount(f => f + 150); }},
              { label: "Refuser poliment", action: () => { setFanCount(f => f + 20); }},
            ]
          },
          {
            cond: history.length >= 2,
            title: "📰 Interview presse spécialisée",
            desc: "Le magazine 'Horlogerie Moderne' veut vous interviewer. Vous pouvez parler de votre philosophie ou vanter vos produits.",
            icon: "📰",
            choices: [
              { label: "Parler philosophie (+Réputation +5)", action: () => { setBrandReputation(r => Math.min(100, r + 5)); setFanCount(f => f + 100); }},
              { label: "Vanter les produits (+Fans +200)", action: () => { setFanCount(f => f + 200); }},
              { label: "Décliner l'interview", action: () => {} },
            ]
          },
          {
            cond: money > 10000,
            title: "🏭 Proposition de sous-traitance",
            desc: "Une grande marque vous propose de fabriquer des composants pour eux. C'est rentable mais ça peut nuire à votre image d'indépendant.",
            icon: "🏭",
            choices: [
              { label: "Accepter (+8000€, Prestige -3)", action: () => { setMoney(m => m + 8000); setBrandReputation(r => Math.max(0, r - 3)); }},
              { label: "Refuser (Prestige +3)", action: () => { setBrandReputation(r => Math.min(100, r + 3)); setFanCount(f => f + 50); }},
            ]
          },
          {
            cond: employees.length >= 1,
            title: "👨‍🔧 Votre meilleur employé veut une augmentation",
            desc: "Votre employé le plus ancien menace de partir si vous ne lui donnez pas une augmentation. Il est compétent mais exigeant.",
            icon: "👨‍🔧",
            choices: [
              { label: "Augmenter (+1000€, moral +5)", action: () => { setMoney(m => m - 1000); setBrandReputation(r => Math.min(100, r + 2)); }},
              { label: "Refuser (risque de départ)", action: () => { if (Math.random() < 0.4) { setEmployees(prev => prev.slice(1)); addLossNotification(0, "👋 Un employé a démissionné !"); } }},
              { label: "Proposer des parts (+prestige, -2000€)", action: () => { setMoney(m => m - 2000); setBrandReputation(r => Math.min(100, r + 5)); setFanCount(f => f + 80); }},
            ]
          },
          {
            cond: fanCount > 200,
            title: "🌟 Célébrité aperçue avec votre montre",
            desc: "Une célébrité a été photographiée portant une de vos montres ! Vous pouvez capitaliser dessus.",
            icon: "🌟",
            choices: [
              { label: "Campagne réseaux sociaux (-2000€, +500 fans)", action: () => { setMoney(m => m - 2000); setFanCount(f => f + 500); setBrandReputation(r => Math.min(100, r + 5)); }},
              { label: "Rester discret (+100 fans, prestige +2)", action: () => { setFanCount(f => f + 100); setBrandReputation(r => Math.min(100, r + 2)); }},
            ]
          },
          {
            cond: history.length >= 3 && brandReputation > 40,
            title: "⚠️ Défaut qualité signalé",
            desc: "Un client influent signale un défaut sur l'une de vos montres récentes. L'affaire pourrait devenir publique.",
            icon: "⚠️",
            choices: [
              { label: "Rappel immédiat (-5000€, prestige +8)", action: () => { setMoney(m => m - 5000); setBrandReputation(r => Math.min(100, r + 8)); setFanCount(f => f + 200); }},
              { label: "Réparation discrète (-1000€)", action: () => { setMoney(m => m - 1000); }},
              { label: "Ignorer (risqué !)", action: () => { if (Math.random() < 0.6) { setBrandReputation(r => Math.max(0, r - 15)); setFanCount(f => Math.max(0, f - 300)); addLossNotification(0, "💀 Scandale public ! Réputation en chute libre."); } }},
            ]
          },
          {
            cond: money > 20000 && currentYear >= 1960,
            title: "🏆 Salon d'horlogerie — Stand disponible",
            desc: "Il reste un stand au prochain salon horloger. C'est cher mais la visibilité est énorme.",
            icon: "🏆",
            choices: [
              { label: "Grand stand (-15000€, +800 fans, prestige +10)", action: () => { setMoney(m => m - 15000); setFanCount(f => f + 800); setBrandReputation(r => Math.min(100, r + 10)); }},
              { label: "Petit stand (-5000€, +300 fans, prestige +4)", action: () => { setMoney(m => m - 5000); setFanCount(f => f + 300); setBrandReputation(r => Math.min(100, r + 4)); }},
              { label: "Pas cette fois", action: () => {} },
            ]
          },
          {
            cond: competitorProducts.length > 3,
            title: "🕵️ Espionnage industriel",
            desc: "Un ancien employé d'un concurrent vous propose des informations sur leur prochain lancement. C'est tentant mais moralement douteux.",
            icon: "🕵️",
            choices: [
              { label: "Accepter (-3000€, avantage marché)", action: () => { setMoney(m => m - 3000); setBrandReputation(r => Math.max(0, r - 2)); setFanCount(f => f + 50); }},
              { label: "Refuser avec dignité (prestige +5)", action: () => { setBrandReputation(r => Math.min(100, r + 5)); setFanCount(f => f + 100); }},
            ]
          },
        ];
        
        const eligibleChoices = choiceEvents.filter(e => e.cond);
        if (eligibleChoices.length > 0) {
          const chosen = eligibleChoices[Math.floor(Math.random() * eligibleChoices.length)];
          setChoiceEvent(chosen);
          setIsPaused(true);
        }
      }
      
      // 📊 Impact sur les prix des matières premières
      if (event.type === 'raw') {
        setMaterials(prev => ({
          steel: { ...prev.steel, price: Math.round(prev.steel.price * 1.15) },
          gold: { ...prev.gold, price: Math.round(prev.gold.price * 1.20) },
          titanium: { ...prev.titanium, price: Math.round(prev.titanium.price * 1.18) },
          ceramics: { ...prev.ceramics, price: Math.round(prev.ceramics.price * 1.12) },
          leather: { ...prev.leather, price: Math.round(prev.leather.price * 1.10) },
        }));
      }
    }
    
    setCompetitorData(prev => {
      const newHistory: any = {};
      
      const updated = prev.map(comp => {
        // Sauvegarder le prix précédent
        const previousPrice = comp.stockPrice;
        
        // 🎯 ENTREPRISE DU JOUEUR : Valorisation indexée au capital
        if (comp.isPlayer && comp.name === companyName) {
          // Valorisation = Capital × Multiplicateur (10x)
          const newMarketCap = money * 10;
          const newPrice = newMarketCap / comp.totalShares;
          
          const priceChange = newPrice - previousPrice;
          const priceChangePct = previousPrice > 0 ? ((newPrice - previousPrice) / previousPrice) * 100 : 0;
          
          // Stocker l'historique
          newHistory[comp.name] = {
            previousPrice,
            priceChange: Math.round(priceChange * 100) / 100,
            priceChangePct: Math.round(priceChangePct * 100) / 100,
          };
          
          return {
            ...comp,
            stockPrice: Math.round(newPrice * 100) / 100,
            marketCap: Math.round(newMarketCap),
            priceChange: Math.round(priceChange * 100) / 100,
            priceChangePct: Math.round(priceChangePct * 100) / 100,
          };
        }
        
        // 📊 VARIATION HEBDOMADAIRE basée sur:
        // 1. Croissance naturelle de l'entreprise (growth)
        // 2. Volatilité hebdomadaire (-10% à +15%)
        // 3. Impact des événements de marché
        
        const randomVolatility = (Math.random() - 0.4) * 0.25; // -10% à +15% sur la semaine
        const weeklyGrowth = Math.pow(comp.growth, 7/365) - 1; // Croissance hebdomadaire
        
        // Impact des événements
        let eventImpact = 0;
        if (marketEvents.length > 0) {
          const latestEvent = marketEvents[0];
          if (latestEvent.sector === 'all') {
            eventImpact = latestEvent.impact;
          } else if (latestEvent.sector === 'luxury' && comp.basePrestige && comp.basePrestige > 50) {
            eventImpact = latestEvent.impact;
          } else if (latestEvent.sector === 'prestige' && comp.basePrestige && comp.basePrestige > 100) {
            eventImpact = latestEvent.impact;
          }
        }
        
        const totalChange = 1 + weeklyGrowth + randomVolatility + eventImpact;
        const newPrice = Math.max(1, comp.stockPrice * totalChange); // Minimum 1€
        
        const newMarketCap = newPrice * comp.totalShares;
        
        // Calculer la variation
        const priceChange = newPrice - previousPrice;
        const priceChangePct = ((newPrice - previousPrice) / previousPrice) * 100;
        
        // Stocker l'historique
        newHistory[comp.name] = {
          previousPrice,
          priceChange: Math.round(priceChange * 100) / 100,
          priceChangePct: Math.round(priceChangePct * 100) / 100,
        };
        
        return {
          ...comp,
          stockPrice: Math.round(newPrice * 100) / 100, // 2 décimales
          marketCap: Math.round(newMarketCap),
          priceChange: Math.round(priceChange * 100) / 100,
          priceChangePct: Math.round(priceChangePct * 100) / 100,
        };
      });
      
      setStockPriceHistory(newHistory);
      return updated;
    });
  }, [daysPassed, gameStarted, money, companyName, lastWeeklyUpdate, marketEvents]); // ✨ Ajout de 'money' comme dépendance
  
  // ─── DAILY SAV REPAIRS ──────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    // Traiter une réparation par jour
    setRepairQueue(prev => {
      if (prev.length === 0) return prev;
      
      const [current, ...rest] = prev;
      if (current.daysLeft > 1) {
        return [{ ...current, daysLeft: current.daysLeft - 1 }, ...rest];
      }
      
      // Réparation terminée
      const repairCost = current.complexity * 5; // Coût basé sur la complexité
      const repairPrice = repairCost * (2 + Math.random()); // Prix = 2-3x le coût
      const profit = Math.round(repairPrice - repairCost);
      
      setMoney(m => m + Math.round(repairPrice));
      setSavStats(s => ({
        totalRepairs: s.totalRepairs + 1,
        totalRevenue: s.totalRevenue + Math.round(repairPrice),
        satisfaction: Math.min(100, s.satisfaction + (Math.random() > 0.3 ? 2 : -5)) // 70% de satisfaction
      }));
      
      return rest;
    });
    
    // Génération aléatoire de nouvelles demandes de réparation (5% chance/jour)
    if (Math.random() < 0.05 && history.length > 0) {
      const randomProduct = history[Math.floor(Math.random() * history.length)];
      const newRepair = {
        id: `repair_${Date.now()}`,
        productName: randomProduct.name,
        complexity: randomProduct.complexity || 5,
        daysLeft: Math.floor(randomProduct.complexity / 3) + 2, // 2-15 jours selon complexité
        createdAt: new Date(currentDate),
      };
      setRepairQueue(prev => [...prev, newRepair]);
    }
  }, [daysPassed, gameStarted, history]);
  
  // ─── WEEKLY MATERIAL PRICE FLUCTUATION ──────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    const currentWeek = Math.floor(daysPassed / 7);
    if (currentWeek === lastMaterialPriceUpdate) return;
    
    setLastMaterialPriceUpdate(currentWeek);
    
    // Variation hebdomadaire des prix de matières premières
    setMaterials(prev => ({
      steel: { ...prev.steel, price: Math.max(30, Math.round(prev.steel.price * (0.9 + Math.random() * 0.2))) },
      gold: { ...prev.gold, price: Math.max(700, Math.round(prev.gold.price * (0.92 + Math.random() * 0.16))) },
      titanium: { ...prev.titanium, price: Math.max(150, Math.round(prev.titanium.price * (0.9 + Math.random() * 0.2))) },
      ceramics: { ...prev.ceramics, price: Math.max(300, Math.round(prev.ceramics.price * (0.88 + Math.random() * 0.24))) },
      leather: { ...prev.leather, price: Math.max(15, Math.round(prev.leather.price * (0.85 + Math.random() * 0.3))) },
    }));
  }, [daysPassed, gameStarted, lastMaterialPriceUpdate]);

  // ─── PROJECT DEVELOPMENT (3 PHASES) ────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    // PHASE 1: Conception
    setProjectsInDev(prev => {
      const finished: any[] = [];
      const remaining = prev.map(proj => {
        if (proj.daysLeft > 0) {
          return { ...proj, daysLeft: proj.daysLeft - 1 };
        } else {
          finished.push(proj);
          return null;
        }
      }).filter(Boolean);
      
      // Déplacer les projets terminés vers la fabrication
      if (finished.length > 0) {
        setProjectsInProduction(prodPrev => [...prodPrev, ...finished.map(f => ({ ...f, daysLeft: f.productionTime }))]);
      }
      
      return remaining;
    });
    
    // PHASE 2: Fabrication
    setProjectsInProduction(prev => {
      const finished: any[] = [];
      const remaining = prev.map(proj => {
        if (proj.daysLeft > 0) {
          return { ...proj, daysLeft: proj.daysLeft - 1 };
        } else {
          finished.push(proj);
          return null;
        }
      }).filter(Boolean);
      
      // Déplacer les projets terminés vers le bêta-test
      if (finished.length > 0) {
        setProjectsInBeta(betaPrev => [...betaPrev, ...finished.map(f => ({ ...f, betaRatings: [], betaScore: 0, betaDaysLeft: 7 }))]);
      }
      
      return remaining;
    });
    
    // PHASE 3: Bêta-Test (7 jours, les testeurs notent progressivement)
    setProjectsInBeta(prev => {
      return prev.map(proj => {
        if (proj.betaDaysLeft > 0) {
          // Ajouter une note chaque jour
          const qualityScore = proj.totalQuality;
          const prestigeScore = proj.totalPrestige;
          const priceScore = proj.price;
          
          // Les bêta-testeurs notent sur 10
          const qualityRating = Math.min(10, (qualityScore / 50) * 10); // Max à 500 qualité = 10/10
          const prestigeRating = Math.min(10, (prestigeScore / 50) * 10); // Max à 500 prestige = 10/10
          const priceRating = Math.max(0, 10 - (priceScore / 1000)); // Prix élevé = note basse
          
          const dailyRating = (qualityRating * 0.4 + prestigeRating * 0.3 + priceRating * 0.3) + (Math.random() * 2 - 1); // +/- 1 aléatoire
          const finalRating = Math.max(0, Math.min(10, dailyRating));
          
          const newRatings = [...proj.betaRatings, finalRating];
          const avgScore = newRatings.reduce((a, b) => a + b, 0) / newRatings.length;
          
          return { 
            ...proj, 
            betaDaysLeft: proj.betaDaysLeft - 1,
            betaRatings: newRatings,
            betaScore: Math.round(avgScore * 10) / 10
          };
        }
        return proj;
      });
    });
  }, [daysPassed, gameStarted]);

  // ─── SIMULATE COMPETITOR LAUNCH ─────────────────────────────────────────
  const simulateCompetitorLaunch = useCallback(() => {
    const comp = COMPETITORS[Math.floor(Math.random() * COMPETITORS.length)];
    const quality = comp.baseQuality + Math.floor(Math.random() * 30);
    const prestige = comp.basePrestige + Math.floor(Math.random() * 30);
    const score = quality + prestige;
    
    setCompetitorProducts(prev => [{
      competitor: comp.name,
      name: `Collection ${Math.floor(Math.random() * 9999)}`,
      quality,
      prestige,
      score,
      date: new Date(currentDate),
    }, ...prev].slice(0, 20));
    
    // Impact sur le prix de l'action
    setCompetitorData(prev => {
      return prev.map(c => {
        if (c.name === comp.name) {
          // Calculer l'impact selon la performance du produit
          // Score élevé = hausse, score faible = baisse
          const expectedScore = comp.baseQuality + comp.basePrestige + 15; // Score moyen attendu
          const performance = score - expectedScore;
          
          // Impact : -15% à +25% selon la performance
          let impact = 0;
          if (performance > 30) {
            impact = 0.15 + Math.random() * 0.10; // +15% à +25% (énorme succès)
          } else if (performance > 10) {
            impact = 0.05 + Math.random() * 0.10; // +5% à +15% (bon produit)
          } else if (performance > -10) {
            impact = -0.02 + Math.random() * 0.04; // -2% à +2% (neutre)
          } else if (performance > -30) {
            impact = -0.10 + Math.random() * 0.05; // -10% à -5% (déception)
          } else {
            impact = -0.20 + Math.random() * 0.05; // -20% à -15% (échec)
          }
          
          const newPrice = Math.max(1, c.stockPrice * (1 + impact));
          const newMarketCap = newPrice * c.totalShares;
          const priceChange = newPrice - c.stockPrice;
          const priceChangePct = ((newPrice - c.stockPrice) / c.stockPrice) * 100;
          
          // Ajouter une nouvelle du marché
          const productName = `Collection ${Math.floor(Math.random() * 9999)}`;
          setStockNews(prev => [{
            id: `${Date.now()}_${Math.random()}`,
            company: comp.name,
            message: `${comp.name} lance un produit ! Action ${priceChangePct >= 0 ? '📈' : '📉'} ${priceChangePct >= 0 ? '+' : ''}${priceChangePct.toFixed(1)}%`,
            type: priceChangePct >= 10 ? 'success' : priceChangePct <= -5 ? 'danger' : 'info',
            time: new Date(currentDate),
          }, ...prev].slice(0, 10));
          
          return {
            ...c,
            stockPrice: Math.round(newPrice * 100) / 100,
            marketCap: Math.round(newMarketCap),
            priceChange: Math.round(priceChange * 100) / 100,
            priceChangePct: Math.round(priceChangePct * 100) / 100,
          };
        }
        return c;
      });
    });
  }, [currentDate]);

  // ─── INITIAL MARKET ACTIVITY ────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    // Générer de l'activité initiale une seule fois au démarrage
    // Utiliser daysPassed pour savoir si c'est vraiment le début
    if (daysPassed > 0) return;
    
    // Lancer 3-5 produits concurrents au départ
    const numInitialProducts = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < numInitialProducts; i++) {
      setTimeout(() => {
        simulateCompetitorLaunch();
      }, i * 500);
    }
    
    // Générer des fluctuations de prix initiales
    setTimeout(() => {
      setStockNews(prev => [{
        id: `${Date.now()}_init`,
        company: "Marché",
        message: "Le marché horloger est dynamique en ce début d'année ! 📊",
        type: 'info',
        time: new Date(currentDate),
      }, ...prev]);
    }, 2000);
  }, [gameStarted, daysPassed, simulateCompetitorLaunch, currentDate]);

  // ─── COMPETITOR PRODUCT LAUNCHES ────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    // Les concurrents lancent régulièrement des produits
    COMPETITORS.forEach(comp => {
      // Fréquence de lancement basée sur launchFreq (en jours)
      // Plus de lancements dans les 30 premiers jours pour créer du mouvement
      const isEarlyGame = daysPassed < 30;
      const launchIntervalDays = Math.floor(1 / comp.launchFreq * 30); // Convertir en jours
      const adjustedInterval = isEarlyGame ? Math.max(3, Math.floor(launchIntervalDays / 2)) : launchIntervalDays;
      
      if (daysPassed % adjustedInterval === 0 && Math.random() < (isEarlyGame ? 0.5 : 0.3)) {
        simulateCompetitorLaunch();
      }
    });
  }, [daysPassed, gameStarted, simulateCompetitorLaunch]);

  // ─── DAILY SALES ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    
    setProductsOnSale(prev => {
      const updated = prev.map(product => {
        if (product.daysLeft > 0) {
          // Ventes journalières
          const dailySales = Math.min(product.unitsLeft, product.dailySales);
          const dailyRevenue = dailySales * product.price;
          
          // ✨ COLLECTE DE L'ARGENT CHAQUE JOUR
          if (dailyRevenue > 0) {
            setMoney(m => m + dailyRevenue);
          }
          
          return {
            ...product,
            daysLeft: product.daysLeft - 1,
            unitsLeft: product.unitsLeft - dailySales,
            unitsSold: product.unitsSold + dailySales,
            totalRevenue: product.totalRevenue + dailyRevenue,
          };
        }
        return product;
      });
      
      // Produits terminés
      const finished = updated.filter(p => p.daysLeft === 0);
      if (finished.length > 0) {
        // Calculer XP et Points de Développement à la fin
        finished.forEach(product => {
          const xpGain = Math.round((product.unitsSold * 3 + product.quality * 0.8) * (1 + bonuses.xpBonus));
          const dpGain = Math.floor(product.complexity / 2);
          
          // Ajouter les données calculées au produit
          product.profit = product.totalRevenue - product.totalCost;
          product.xpGain = xpGain;
          product.dpGain = dpGain;
          
          // XP et Points de Développement à la fin
          setXp(x => x + xpGain);
          setDevPoints(dp => dp + dpGain);
          
          // Mise à jour réputation
          const soldPct = product.unitsSold / product.volume;
          const repChange = soldPct > 0.8 ? 5 : soldPct > 0.5 ? 2 : -3;
          setBrandReputation(r => Math.max(0, Math.min(100, r + repChange)));
          
          // ⭐ BONUS/PÉNALITÉ DE FANS selon les ventes
          let fansChange = 0;
          if (soldPct >= 1.0) {
            // SOLD OUT ! Gros bonus de fans
            fansChange = Math.round(product.volume * 0.5); // 50% du volume
          } else if (soldPct >= 0.8) {
            // Très bonnes ventes
            fansChange = Math.round(product.volume * 0.2);
          } else if (soldPct >= 0.5) {
            // Ventes moyennes - petit bonus
            fansChange = Math.round(product.volume * 0.05);
          } else {
            // Mauvaises ventes - perte de fans
            fansChange = -Math.round(product.volume * 0.1);
          }
          
          setFanCount(prev => Math.max(0, prev + fansChange));
          product.fansChange = fansChange; // Stocker pour affichage
          
          // Ajouter à l'historique
          setHistory(h => [{
            ...product,
            soldPct: Math.round(soldPct * 100),
            date: new Date(currentDate),
          }, ...h]);
        });
        
        // Afficher les résultats (après avoir ajouté les données calculées)
        setSaleResults(prev => [...finished, ...prev]);
        
        // Retirer les produits terminés
        return updated.filter(p => p.daysLeft > 0);
      }
      
      return updated;
    });
  }, [daysPassed, gameStarted]);

  const activeConceptionProjects = projectsInDev.filter(p => p.daysLeft > 0);
  const activeProductionProjects = projectsInProduction.filter(p => p.daysLeft > 0);
  const activeBetaProjects = projectsInBeta.filter(p => p.betaDaysLeft > 0);
  const completeBetaProjects = projectsInBeta.filter(p => p.betaDaysLeft === 0);

  // ─── PLAYER LEVEL & BONUSES ─────────────────────────────────────────────
  const playerLevel = useMemo(() => {
    let lvl = 1;
    while (getXpForLevel(lvl + 1) <= xp) lvl++;
    return lvl;
  }, [xp]);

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
        else if (e === "quality_prestige") { b.quality += (v as any).q; b.prestige += (v as any).p; }
        else if (e === "prestige_marketing") { b.prestige += (v as any).p; b.marketing += (v as any).m; }
        else if (e === "volume_defect") { b.volumeBonus += (v as any).vol; b.defect += (v as any).def; }
        else if (e === "quality_volume") { b.quality += (v as any).q; b.volumeBonus += (v as any).v; }
        else if (e === "quality_xp") { b.quality += (v as any).q; b.xpBonus += (v as any).x; }
      }
    }

    employees.forEach(emp => {
      const empData = EMPLOYEES.find(e => e.id === emp.id);
      if (empData) {
        if (empData.productionBonus) b.volumeBonus += empData.productionBonus * 100;
        if (empData.qualityBonus) b.quality += empData.qualityBonus;
        if (empData.prestigeBonus) b.prestige += empData.prestigeBonus;
        if (empData.marketingBonus) b.marketing += empData.marketingBonus;
        if (empData.salesBonus) b.sales += empData.salesBonus;
        if (empData.costReduction) b.costReduction += empData.costReduction;
      }
    });

    return b;
  }, [owned, employees]);

  const maxVolume = 50 + bonuses.volumeBonus;
  const currentYear = currentDate.getFullYear();

  // ─── AVAILABLE ITEMS ────────────────────────────────────────────────────
  const availableMovements = MOVEMENTS.filter(m => m.minYear <= currentYear && playerLevel >= m.minLevel);
  const availableCases = CASES.filter(c => c.minYear <= currentYear && playerLevel >= c.minLevel);
  const availableBracelets = BRACELETS.filter(b => b.minYear <= currentYear && playerLevel >= b.minLevel);
  const availableGlasses = GLASSES.filter(g => g.minYear <= currentYear && playerLevel >= g.minLevel);
  const availableExtras = EXTRAS.filter(e => e.minYear <= currentYear && playerLevel >= e.minLevel);
  const availableHands = HANDS.filter(h => playerLevel >= h.minLevel);
  const availableCrowns = CROWNS.filter(c => !c.minLevel || playerLevel >= c.minLevel);
  const availableLogos = LOGOS.filter(l => !l.minLevel || playerLevel >= l.minLevel);
  const availableDialColors = DIAL_COLORS.filter(d => !d.minLevel || playerLevel >= d.minLevel);
  const availableCaseQualities = CASE_QUALITY.filter(cq => !cq.minLevel || playerLevel >= cq.minLevel);
  const availableCaseShapes = CASE_SHAPES.filter(cs => playerLevel >= cs.minLevel);
  const availableLEDs = LED_OPTIONS.filter(led => (!led.minYear || led.minYear <= currentYear) && playerLevel >= led.minLevel);

  // ─── CALCULATE WATCH STATS ──────────────────────────────────────────────
  const mov = MOVEMENTS.find(m => m.id === selMov);
  const cas = CASES.find(c => c.id === selCase);
  const bra = BRACELETS.find(b => b.id === selBra);
  const gla = GLASSES.find(g => g.id === selGlass);
  const hand = HANDS.find(h => h.id === selHands);
  const crown = CROWNS.find(c => c.id === selCrown);
  const logo = LOGOS.find(l => l.id === selLogo);
  const dialColor = DIAL_COLORS.find(d => d.id === selDialColor);
  const caseQuality = CASE_QUALITY.find(cq => cq.id === selCaseQuality);
  const caseShape = CASE_SHAPES.find(cs => cs.id === selCaseShape);
  const ledOption = LED_OPTIONS.find(led => led.id === selLED);
  const extList = EXTRAS.filter(e => selExtras.includes(e.id));

  const rawUnitCost = 
    (mov?.cost || 0) + 
    (cas?.cost || 0) + 
    (bra?.cost || 0) + 
    (gla?.cost || 0) + 
    (hand?.cost || 0) + 
    (crown?.cost || 0) + 
    (logo?.cost || 0) + 
    (dialColor?.cost || 0) +
    (caseQuality?.cost || 0) +
    (caseShape?.cost || 0) +
    (ledOption?.cost || 0) +
    extList.reduce((s, e) => s + e.cost, 0);

  const unitCost = Math.round(rawUnitCost * (1 - bonuses.costReduction));

  const totalQuality = Math.round((
    (mov?.quality || 0) +
    (cas?.quality || 0) +
    (bra?.quality || 0) +
    (gla?.quality || 0) +
    (hand?.quality || 0) +
    (crown?.quality || 0) +
    (ledOption?.quality || 0) +
    extList.reduce((s, e) => s + e.quality, 0)
  ) * (1 + bonuses.quality) * (caseQuality?.mult || 1.0) * (1 - bonuses.defect * 0.3));

  const totalPrestige = Math.round((
    (mov?.prestige || 0) +
    (cas?.prestige || 0) +
    (bra?.prestige || 0) +
    (gla?.prestige || 0) +
    (hand?.prestige || 0) +
    (crown?.prestige || 0) +
    (logo?.prestige || 0) +
    (dialColor?.prestige || 0) +
    (caseShape?.prestige || 0) +
    (ledOption?.prestige || 0) +
    extList.reduce((s, e) => s + e.prestige, 0)
  ) * (1 + bonuses.prestige) * (caseQuality?.prestigeMult || 1.0));

  const complexity = (mov?.complexity || 0) + extList.reduce((s, e) => s + (e.complexity || 0), 0);
  const conceptionTime = Math.max(3, Math.floor(complexity * 1.5));
  const productionTime = Math.max(5, Math.floor(complexity * 2));

  // ─── SYNERGY & COLLECTION STYLE ──────────────────────────────────────
  const collectionStyleData = COLLECTION_STYLES.find(s => s.id === selCollectionStyle);
  const allComponentIds = [selMov, selCase, selBra, selGlass, selCaseShape, ...selExtras];
  
  const activeSynergies = (collectionStyleData?.synergies || []).filter(syn => 
    syn.components.every(comp => allComponentIds.includes(comp))
  );
  const synergyBonus = activeSynergies.reduce((sum, s) => sum + s.bonus, 0);
  const stylePrestigeBonus = collectionStyleData?.prestigeBonus || 0;
  const styleDemandBonus = collectionStyleData?.demandBonus || 0;

  const finalQuality = totalQuality + Math.round(synergyBonus * 0.5);
  const finalPrestige = Math.round(totalPrestige * (1 + stylePrestigeBonus) + synergyBonus);

  // ─── PRE-LAUNCH ANALYSIS ─────────────────────────────────────────────
  const idealPrice = Math.round(unitCost * 2.5);
  const priceNum = parseInt(price) || idealPrice;
  const priceRatio = priceNum / (unitCost * 2.5);
  const qualityPerPrice = finalQuality / Math.max(1, priceNum);
  
  const preLaunchAnalysis = useMemo(() => {
    const pNum = parseInt(price) || idealPrice;
    const pRatio = pNum / Math.max(1, unitCost * 2.5);
    const qpp = finalQuality / Math.max(1, pNum);
    
    let demandLabel = ""; let demandColor = ""; let demandPct = 50;
    if (pRatio < 0.6) { demandLabel = "🔥 Très forte demande"; demandColor = "text-green-400"; demandPct = 95; }
    else if (pRatio < 0.9) { demandLabel = "📈 Bonne demande"; demandColor = "text-green-400"; demandPct = 80; }
    else if (pRatio < 1.3) { demandLabel = "📊 Demande correcte"; demandColor = "text-blue-400"; demandPct = 60; }
    else if (pRatio < 2.0) { demandLabel = "📉 Demande faible"; demandColor = "text-orange-400"; demandPct = 35; }
    else { demandLabel = "⛔ Trop cher, risque d'échec"; demandColor = "text-red-400"; demandPct = 15; }

    let qpLabel = ""; let qpColor = "";
    if (qpp > 0.15) { qpLabel = "⭐ Excellent rapport qualité/prix"; qpColor = "text-green-400"; }
    else if (qpp > 0.08) { qpLabel = "👍 Bon rapport qualité/prix"; qpColor = "text-blue-400"; }
    else if (qpp > 0.04) { qpLabel = "⚠️ Rapport qualité/prix moyen"; qpColor = "text-orange-400"; }
    else { qpLabel = "❌ Prix trop élevé pour la qualité"; qpColor = "text-red-400"; }

    let targetLabel = "";
    if (pNum < 200) targetLabel = "🏪 Grand public";
    else if (pNum < 800) targetLabel = "👔 Passionnés";
    else if (pNum < 3000) targetLabel = "🎩 Collectionneurs";
    else targetLabel = "👑 Ultra-luxe (niche)";

    let riskLabel = ""; let riskColor = "";
    const riskScore = (pRatio > 2 ? 40 : 0) + (finalQuality < 20 ? 30 : 0) + (finalPrestige < 10 ? 20 : 0) + (pNum > 5000 && finalQuality < 50 ? 30 : 0);
    if (riskScore >= 60) { riskLabel = "🔴 Risque très élevé"; riskColor = "text-red-400"; }
    else if (riskScore >= 30) { riskLabel = "🟡 Risque modéré"; riskColor = "text-orange-400"; }
    else { riskLabel = "🟢 Risque faible"; riskColor = "text-green-400"; }

    return { demandLabel, demandColor, demandPct, qpLabel, qpColor, targetLabel, riskLabel, riskColor };
  }, [price, unitCost, finalQuality, finalPrestige, idealPrice]);

  const totalCost = unitCost * volume;
  const idealPriceCalc = Math.round(unitCost * 2.5);
  const score = Math.round((finalQuality + finalPrestige) * (1 + bonuses.marketing));

  // ─── LAUNCH PROJECT ─────────────────────────────────────────────────────
  function startProject() {
    if (totalCost > money) return alert("Budget insuffisant !");
    if (!colName) return alert("Donnez un nom à la collection !");

    setMoney(prev => prev - totalCost);
    addLossNotification(totalCost, `⚙️ Production: ${colName} (${volume} unités)`);

    const project = {
      id: `proj_${Date.now()}`,
      name: colName,
      movementId: selMov,
      caseId: selCase,
      caseShapeId: selCaseShape, // Nouvelle: forme du boîtier
      braceletId: selBra,
      glassId: selGlass,
      handsId: selHands,
      crownId: selCrown,
      logoId: selLogo,
      dialColorId: selDialColor,
      dialText: selDialText, // Nouvelle: texte personnalisé
      ledOptionId: selLED, // Nouvelle: option LED
      caseQualityId: selCaseQuality,
      extrasIds: [...selExtras],
      volume,
      price: parseInt(price) || idealPrice,
      withAd,
      unitCost,
      totalCost,
      totalQuality,
      totalPrestige,
      score,
      complexity,
      daysLeft: conceptionTime,
      totalConceptionDays: conceptionTime,
      productionTime,
    };

    setProjectsInDev(prev => [...prev, project]);
    setAtelierStep(0);
    setColName("");
    setSelExtras([]);
    setSelDialText(""); // Réinitialiser le texte du cadran
    setWithAd(false);
    setScreen("bureau");
  }

  // ─── LAUNCH COMPLETED PROJECT ───────────────────────────────────────────
  function launchProject(proj: any) {
    // 🚫 REJET QUALITÉ/PRIX : Si mauvaise qualité + prix élevé = personne n'achète
    const qualityPerPrice = proj.totalQuality / Math.max(1, proj.price);
    const isOverpriced = proj.price > proj.unitCost * 5; // Prix > 5x le coût
    const isLowQuality = proj.totalQuality < 30;
    
    if (isOverpriced && isLowQuality) {
      alert(`❌ ÉCHEC DU LANCEMENT\n\n"${proj.name}" est un DÉSASTRE !\n\nLa qualité est trop faible (${proj.totalQuality}) pour un prix aussi élevé (${proj.price}€).\n\nLes clients ont rejeté le produit. Vous perdez tout votre investissement.`);
      setProjectsInBeta(prev => prev.filter(p => p.id !== proj.id));
      setBrandReputation(prev => Math.max(0, prev - 10));
      return;
    }
    
    // Algorithme de vente complexe basé sur sentiment clients et concurrence
    const customerSentiment = calculateCustomerSentiment(proj);
    const competitorStrength = calculateCompetitorStrength();
    
    const priceRatio = proj.price / (proj.unitCost * 2.5);
    let demandMult = 1.0;
    
    // Plus c'est pas cher, plus ça se vend
    if (priceRatio < 0.5) demandMult = 3.0;
    else if (priceRatio < 0.8) demandMult = 2.0;
    else if (priceRatio < 1.2) demandMult = 1.2;
    else if (priceRatio < 2.0) demandMult = 0.6;
    else demandMult = 0.2;
    
    // 🎯 Réduction supplémentaire si rapport qualité/prix est mauvais
    if (qualityPerPrice < 0.05 && proj.price > 500) {
      demandMult *= 0.3; // Grosse pénalité
    } else if (qualityPerPrice < 0.1 && proj.price > 300) {
      demandMult *= 0.6; // Pénalité moyenne
    }

    // Sentiment client (qualité, prestige, pub)
    const sentimentMult = customerSentiment / 100;
    
    // Force concurrente
    const competitionMult = Math.max(0.3, 1 - (competitorStrength / 200));
    
    // ⭐ MULTIPLICATEUR DE FANS (plus de fans = plus de ventes)
    const fanMultiplier = 1 + Math.min(1.5, (fanCount / 5000)); // Max +150% pour 5000+ fans
    
    const finalDemand = demandMult * sentimentMult * competitionMult * (1 + bonuses.sales) * fanMultiplier * (1 + campaignBonuses.demand);
    
    // 📅 HISTORICAL EVENT BONUS
    let historicalMult = 1.0;
    if (activeHistoricalEvent?.effects) {
      const eff = activeHistoricalEvent.effects;
      if (eff.luxuryBonus && proj.totalPrestige > 50) historicalMult += eff.luxuryBonus;
      if (eff.demandReduction) historicalMult -= eff.demandReduction;
      if (eff.chronoDemand && (proj.movementId === "chrono")) historicalMult *= eff.chronoDemand;
      if (eff.goldDemand && (proj.caseId === "or_jaune" || proj.caseId === "or_rose")) historicalMult *= eff.goldDemand;
      if (eff.quartzDemand && (proj.movementId === "quartz" || proj.movementId === "quartz_pro")) historicalMult *= eff.quartzDemand;
      if (eff.mecaDemand && (proj.movementId === "meca_simple" || proj.movementId === "auto" || proj.movementId === "auto_deco")) historicalMult *= eff.mecaDemand;
    }
    
    const soldPct = Math.min(1, Math.max(0.1, finalDemand * Math.max(0.3, historicalMult)));
    
    // Période de vente : 30 à 90 jours selon le prestige
    const saleDuration = Math.max(30, Math.min(90, 30 + Math.floor(proj.totalPrestige / 5)));
    
    // Ventes journalières moyennes
    const totalSales = Math.round(proj.volume * soldPct);
    const dailySales = Math.max(1, Math.ceil(totalSales / saleDuration));
    
    // Créer le produit en vente
    const productOnSale = {
      id: `sale_${Date.now()}`,
      name: proj.name,
      volume: proj.volume,
      unitsLeft: proj.volume,
      unitsSold: 0,
      price: proj.price,
      unitCost: proj.unitCost,
      totalCost: proj.totalCost,
      totalRevenue: 0,
      quality: proj.totalQuality,
      prestige: proj.totalPrestige,
      complexity: proj.complexity,
      withAd: proj.withAd,
      daysLeft: saleDuration,
      totalDays: saleDuration,
      dailySales,
      expectedSales: totalSales,
      customerSentiment: Math.round(customerSentiment),
      competitorStrength: Math.round(competitorStrength),
      // Preserve component IDs for history/missions
      movementId: proj.movementId,
      caseId: proj.caseId,
      caseShapeId: proj.caseShapeId,
      braceletId: proj.braceletId,
      glassId: proj.glassId,
      handsId: proj.handsId,
      crownId: proj.crownId,
      logoId: proj.logoId,
      dialColorId: proj.dialColorId,
      dialText: proj.dialText,
      caseQualityId: proj.caseQualityId,
      extrasIds: proj.extrasIds,
    };
    
    setProductsOnSale(prev => [...prev, productOnSale]);
    setProjectsInBeta(prev => prev.filter(p => p.id !== proj.id));
    
    // ⭐ AJOUTER AU HISTORIQUE DES PRODUITS
    setProductHistory(prev => [{
      movementId: proj.movementId,
      caseId: proj.caseId,
      braceletId: proj.braceletId,
      name: proj.name,
      quality: proj.totalQuality,
      prestige: proj.totalPrestige,
      launchDate: new Date(currentDate),
    }, ...prev]);
    
    // ⭐ CALCUL DES FANS GAGNÉS
    const fansGained = calculateFansGained(proj, customerSentiment);
    setFanCount(prev => prev + fansGained);
    
    // 📰 Ajouter une nouvelle du marché pour le lancement
    const productScore = proj.totalQuality + proj.totalPrestige;
    let newsType = 'info';
    let newsEmoji = '📢';
    
    if (productScore > 200) {
      newsType = 'success';
      newsEmoji = '🌟';
    } else if (productScore > 150) {
      newsType = 'success';
      newsEmoji = '📈';
    } else if (productScore < 50) {
      newsType = 'danger';
      newsEmoji = '📉';
    }
    
    setStockNews(prev => [{
      id: `${Date.now()}_${Math.random()}`,
      company: companyName,
      message: `${newsEmoji} ${proj.name} lancé ! (Q: ${proj.totalQuality}, P: ${proj.totalPrestige}) | +${fansGained} fans ⭐`,
      type: newsType,
      time: new Date(currentDate),
    }, ...prev].slice(0, 10));
    
    // Lancement concurrent
    if (Math.random() < 0.4) {
      simulateCompetitorLaunch();
    }
  }

  function calculateCustomerSentiment(proj: any): number {
    let sentiment = 50;
    
    // 🎯 QUALITÉ ET PRESTIGE
    sentiment += proj.totalQuality * 0.3;
    sentiment += proj.totalPrestige * 0.2;
    
    // 🎯 RÉPUTATION DE LA MARQUE
    sentiment += brandReputation * 0.2;
    
    // 🎯 PUBLICITÉ
    if (proj.withAd) sentiment += 15;
    
    // 📢 CAMPAGNES MARKETING ACTIVES
    sentiment += campaignBonuses.demand * 30; // Chaque campagne active booste le sentiment
    sentiment += campaignBonuses.prestige * 20;
    
    // ⭐ NOMBRE DE FANS (plus il y a de fans, plus l'intérêt augmente)
    const fanBonus = Math.min(30, (fanCount / 1000) * 10); // Max +30 pour 3000+ fans
    sentiment += fanBonus;
    
    // 📊 NOTE BÊTA-TESTEURS
    if (proj.betaScore) {
      const betaBonus = (proj.betaScore - 5) * 3; // Note de 5 = neutre, >5 = bonus, <5 = malus
      sentiment += betaBonus;
    }
    
    // 🔁 PÉNALITÉ DE RÉPÉTITION (produits similaires)
    const repetitionPenalty = calculateRepetitionPenalty(proj);
    sentiment -= repetitionPenalty;
    
    // 📅 TENDANCES DU MARCHÉ SELON LA DATE
    const marketTrends = calculateMarketTrends(proj);
    sentiment += marketTrends;
    
    return Math.max(10, Math.min(100, sentiment)); // Entre 10 et 100
  }
  
  // 🔁 Calculer la pénalité de répétition
  function calculateRepetitionPenalty(proj: any): number {
    // Compter les produits similaires récents (même mouvement ET même boîtier)
    const recentProducts = productHistory.slice(0, 10); // 10 derniers produits
    
    let similarCount = 0;
    for (const oldProd of recentProducts) {
      if (oldProd.movementId === proj.movementId && oldProd.caseId === proj.caseId) {
        similarCount++;
      }
    }
    
    // Pénalité progressive : 0, 5, 12, 22, 35...
    if (similarCount === 0) return 0;
    if (similarCount === 1) return 5;
    if (similarCount === 2) return 12;
    if (similarCount === 3) return 22;
    return 35; // Max pénalité
  }
  
  // 📅 Tendances du marché selon la date
  function calculateMarketTrends(proj: any): number {
    const year = currentDate.getFullYear();
    let trendBonus = 0;
    
    // 🔥 TENDANCES PAR ÉPOQUE
    // Années 50-60: Préférence pour mécanique classique
    if (year >= 1950 && year < 1970) {
      if (proj.movementId === "meca_simple" || proj.movementId === "auto") trendBonus += 5;
    }
    
    // Années 70-80: Révolution quartz
    if (year >= 1970 && year < 1990) {
      if (proj.movementId === "quartz" || proj.movementId === "quartz_pro") trendBonus += 8;
    }
    
    // Années 90-2000: Retour au luxe et complications
    if (year >= 1990 && year < 2010) {
      if (proj.movementId === "chrono" || proj.movementId === "perpetual" || proj.movementId === "tourbillon") trendBonus += 10;
      if (proj.caseId === "or_jaune" || proj.caseId === "or_rose" || proj.caseId === "platine") trendBonus += 5;
    }
    
    // Années 2010+: Matériaux modernes et sport-luxe
    if (year >= 2010) {
      if (proj.caseId === "ceramique" || proj.caseId === "titane") trendBonus += 8;
      if (proj.extrasIds?.includes("squelette") || proj.extrasIds?.includes("metiers_art")) trendBonus += 6;
    }
    
    return trendBonus;
  }

  function calculateCompetitorStrength(): number {
    const recentCompetitors = competitorProducts.slice(0, 5);
    if (recentCompetitors.length === 0) return 20;
    const avgScore = recentCompetitors.reduce((sum, p) => sum + (p.score || 50), 0) / recentCompetitors.length;
    return Math.min(150, avgScore);
  }

  // ⭐ Calculer les fans gagnés suite au lancement
  function calculateFansGained(proj: any, customerSentiment: number): number {
    let fans = 0;
    
    // 🎯 BASE : Qualité et prestige du produit
    fans += proj.totalQuality * 2;
    fans += proj.totalPrestige * 3;
    
    // 🎯 NOTE BÊTA-TESTEURS (très important)
    if (proj.betaScore) {
      fans += (proj.betaScore - 5) * 50; // Une bonne note = beaucoup de fans
    }
    
    // 🎯 MARKETING & PUBLICITÉ
    if (proj.withAd) {
      fans += 200; // La pub attire beaucoup de fans
    }
    
    // 🎯 BONUS UPGRADES MARKETING
    fans += fans * bonuses.marketing * 0.5; // Les upgrades marketing augmentent les fans
    
    // 🎯 SENTIMENT CLIENT ÉLEVÉ = PLUS DE FANS
    fans += (customerSentiment - 50) * 10; // Sentiment >50 = bonus
    
    // 🔻 PÉNALITÉ SI PRODUIT RÉPÉTITIF
    const repetitionPenalty = calculateRepetitionPenalty(proj);
    fans -= repetitionPenalty * 30; // Grosse pénalité en fans
    
    return Math.max(0, Math.round(fans)); // Minimum 0
  }

  // ─── RELAUNCH OLD PROJECT ───────────────────────────────────────────────
  function relaunchOldProject(oldProject: any) {
    const yearsOld = (currentDate.getTime() - oldProject.date.getTime()) / (365 * 24 * 60 * 60 * 1000);
    const isIconic = yearsOld >= 15;
    
    // 🏆 PROJETS ICONIQUES (15+ ans) = Prestige augmenté
    // 📉 PROJETS RÉCENTS (<15 ans) = Perte de prestige temporelle
    let prestigeModifier = 1.0;
    if (isIconic) {
      // Édition limitée ou collaboration = bonus de prestige
      prestigeModifier = 1.5 + (yearsOld - 15) * 0.05; // +50% minimum, +5% par année au-delà de 15 ans
    } else {
      // Perte de prestige : -5% par année depuis le lancement
      prestigeModifier = Math.max(0.3, 1 - (yearsOld * 0.05));
    }
    
    const newPrestige = Math.round(oldProject.prestige * prestigeModifier);
    const relaunchCost = Math.round(oldProject.totalCost * 0.6); // 60% du coût original
    
    if (money < relaunchCost) {
      return alert(`Budget insuffisant ! Coût de relance : ${fmt(relaunchCost)}€`);
    }
    
    const confirmMsg = isIconic 
      ? `🏆 RELANCER UN CLASSIQUE ICONIQUE\n\n"${oldProject.name}" (${Math.floor(yearsOld)} ans)\n\nCe modèle est devenu ICONIQUE !\nPrestige : ${oldProject.prestige} → ${newPrestige} (+${Math.round((prestigeModifier - 1) * 100)}%)\n\nÉdition limitée spéciale\nCoût : ${fmt(relaunchCost)}€\n\nLancer la production ?`
      : `🔄 RELANCER UN ANCIEN MODÈLE\n\n"${oldProject.name}" (${Math.floor(yearsOld)} ans)\n\nPrestige : ${oldProject.prestige} → ${newPrestige} (${Math.round((prestigeModifier - 1) * 100)}%)\n⚠️ Perte de prestige due au temps\n\nCoût : ${fmt(relaunchCost)}€\n\nLancer la production ?`;
    
    if (!window.confirm(confirmMsg)) return;
    
    setMoney(prev => prev - relaunchCost);
    addLossNotification(relaunchCost, `🔄 Relance: ${oldProject.name}`);
    
    const relaunchedProject = {
      id: `proj_${Date.now()}`,
      name: isIconic ? `${oldProject.name} Heritage Edition` : `${oldProject.name} V2`,
      movementId: oldProject.movementId,
      caseId: oldProject.caseId,
      braceletId: oldProject.braceletId,
      glassId: oldProject.glassId,
      handsId: oldProject.handsId,
      crownId: oldProject.crownId,
      logoId: oldProject.logoId,
      dialColorId: oldProject.dialColorId,
      caseQualityId: oldProject.caseQualityId,
      extrasIds: oldProject.extrasIds || [],
      volume: Math.floor(oldProject.volume * (isIconic ? 0.5 : 0.8)), // Volume réduit
      price: Math.round(oldProject.price * (isIconic ? 1.8 : 1.1)), // Prix majoré si iconique
      withAd: false,
      unitCost: oldProject.unitCost,
      totalCost: relaunchCost,
      totalQuality: oldProject.quality,
      totalPrestige: newPrestige,
      score: oldProject.quality + newPrestige,
      complexity: oldProject.complexity || 5,
      daysLeft: Math.floor((oldProject.complexity || 5) * 1.2), // Conception réduite
      totalConceptionDays: Math.floor((oldProject.complexity || 5) * 1.2),
      productionTime: Math.floor((oldProject.complexity || 5) * 1.5),
      isRelaunch: true,
      originalProject: oldProject.name,
    };
    
    setProjectsInDev(prev => [...prev, relaunchedProject]);
    setScreen("bureau");
  }

  // ─── UPGRADES ───────────────────────────────────────────────────────────
  function canBuyUpgrade(up: any) {
    if (owned.includes(up.id)) return false;
    if (up.requires && !owned.includes(up.requires)) return false;
    return money >= up.cost && devPoints >= (up.dpCost || 0);
  }

  function buyUpgrade(up: any) {
    if (!canBuyUpgrade(up)) return;
    setMoney(prev => prev - up.cost);
    addLossNotification(up.cost, `🔧 Upgrade: ${up.name}`);
    setDevPoints(prev => prev - (up.dpCost || 0));
    setOwned(prev => [...prev, up.id]);
  }

  // ─── EMPLOYEES ──────────────────────────────────────────────────────────
  function hireEmployee(empId: string) {
    const emp = EMPLOYEES.find(e => e.id === empId);
    if (!emp) return;
    if (emp.requires) {
      const hasRequired = employees.some(e => e.id === emp.requires);
      if (!hasRequired) return alert(`Vous devez d'abord recruter ${EMPLOYEES.find(e => e.id === emp.requires)?.name}`);
    }
    if (money < emp.cost) return alert("Budget insuffisant !");
    setMoney(prev => prev - emp.cost);
    addLossNotification(emp.cost, `👤 Recrutement: ${emp.name}`);
    setEmployees(prev => [...prev, { id: empId, hiredDate: new Date(currentDate) }]);
  }

  // ─── MATERIAL TRADING ───────────────────────────────────────────────────
  function buyMaterial(materialType: keyof typeof materials, qty: number) {
    const material = materials[materialType];
    const cost = material.price * qty;
    
    if (money < cost) return alert("Budget insuffisant !");
    
    setMoney(prev => prev - cost);
    addLossNotification(cost, `🔧 Achat ${qty} unités de ${String(materialType)}`);
    setMaterials(prev => ({
      ...prev,
      [materialType]: { ...prev[materialType], owned: prev[materialType].owned + qty }
    }));
  }
  
  function sellMaterial(materialType: keyof typeof materials, qty: number) {
    const material = materials[materialType];
    
    if (material.owned < qty) return alert("Stock insuffisant !");
    
    const revenue = material.price * qty;
    setMoney(prev => prev + revenue);
    setMaterials(prev => ({
      ...prev,
      [materialType]: { ...prev[materialType], owned: prev[materialType].owned - qty }
    }));
  }

  // ─── MARKET ACTIONS ─────────────────────────────────────────────────────
  function buyShares(compName: string, qty: number) {
    const comp = competitorData.find(c => c.name === compName);
    if (!comp) return;
    
    // 🎯 LIMITE : Ne pas acheter plus d'actions que disponibles
    const current = stocks[compName] || { shares: 0, avgPrice: 0 };
    const availableShares = comp.totalShares - current.shares;
    
    if (qty > availableShares) {
      return alert(`Impossible ! Il reste seulement ${fmt(availableShares)} actions disponibles.`);
    }
    
    const cost = comp.stockPrice * qty;
    if (money < cost) return alert("Budget insuffisant !");
    
    setMoney(prev => prev - cost);
    addLossNotification(cost, `📈 Achat ${qty} actions ${compName}`);
    setStocks((prev: any) => {
      const totalShares = current.shares + qty;
      const newAvg = ((current.shares * current.avgPrice) + cost) / totalShares;
      return { ...prev, [compName]: { shares: totalShares, avgPrice: newAvg } };
    });
  }

  function sellShares(compName: string, qty: number) {
    const comp = competitorData.find(c => c.name === compName);
    if (!comp) return;
    const current = stocks[compName] || { shares: 0, avgPrice: 0 };
    if (current.shares < qty) return alert("Pas assez d'actions !");
    
    const revenue = comp.stockPrice * qty;
    setMoney(prev => prev + revenue);
    setStocks((prev: any) => {
      const newShares = current.shares - qty;
      return { ...prev, [compName]: { shares: newShares, avgPrice: current.avgPrice } };
    });
  }

  function mergeCompany(compName: string) {
    const comp = competitorData.find(c => c.name === compName);
    if (!comp) return;
    const current = stocks[compName] || { shares: 0, avgPrice: 0 };
    const ownership = (current.shares / comp.totalShares) * 100;
    
    if (ownership < 50) return alert("Vous devez détenir plus de 50% des actions pour fusionner !");
    
    const confirm = window.confirm(`Fusionner avec ${compName} ? Vous gagnez +${Math.floor(comp.marketCap * 0.1)}€ et +20 Prestige`);
    if (!confirm) return;
    
    setMoney(prev => prev + Math.floor(comp.marketCap * 0.1));
    setBrandReputation(prev => Math.min(100, prev + 20));
    setCompletedMergers(prev => prev + 1);
    
    // Retirer l'entreprise
    setCompetitorData(prev => prev.filter(c => c.name !== compName));
    setStocks((prev: any) => {
      const newStocks = { ...prev };
      delete newStocks[compName];
      return newStocks;
    });
  }

  // ─── UI HELPERS ─────────────────────────────────────────────────────────
  function toggleExtra(id: string) {
    setSelExtras(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  }

  // Fonction pour faire un split d'actions (augmentation de capital)
  function splitShares(ratio: number) {
    setCompetitorData(prev => prev.map(c => {
      if (c.isPlayer && c.name === companyName) {
        return {
          ...c,
          totalShares: c.totalShares * ratio,
        };
      }
      return c;
    }));
  }

  const xpCurrent = getXpForLevel(playerLevel);
  const xpNext = getXpForLevel(playerLevel + 1);
  const xpPct = Math.min(100, ((xp - xpCurrent) / Math.max(1, xpNext - xpCurrent)) * 100);
  const title = getTitle(playerLevel);

  // ─── LEVEL UP DETECTION ─────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted) return;
    if (playerLevel > previousLevel && previousLevel > 0) {
      setShowLevelUp(true);
      setIsPaused(true);
    }
    setPreviousLevel(playerLevel);
  }, [playerLevel, gameStarted]);

  // ─── AUTOSAVE (every 30 in-game days) ────────────────────────────────────
  useEffect(() => {
    if (!gameStarted || daysPassed === 0 || daysPassed % 30 !== 0) return;
    try {
      const saveData = {
        v: 3, companyName, founderName, money, xp, devPoints, owned, 
        history: history.map(h => ({ ...h, date: h.date instanceof Date ? h.date.toISOString() : h.date })),
        currentDate: currentDate.toISOString(), daysPassed, 
        employees: employees.map(e => ({ ...e, hiredDate: e.hiredDate instanceof Date ? e.hiredDate.toISOString() : e.hiredDate })),
        brandReputation, fanCount, completedMissions, completedMergers, totalCampaigns,
        totalMarketingSpent, productHistory, stocks, savStats, materials,
      };
      localStorage.setItem('watchtycoon_autosave', JSON.stringify(saveData));
    } catch (e) { /* silently fail if storage full */ }
  }, [daysPassed]);

  // ─── AUTO-LOAD on mount ─────────────────────────────────────────────────
  useEffect(() => {
    if (gameStarted) return;
    try {
      const saved = localStorage.getItem('watchtycoon_autosave');
      if (!saved) return;
      const data = JSON.parse(saved);
      if (!data.v || !data.companyName) return;
      // Show prompt to resume
      const resume = window.confirm(`💾 Sauvegarde automatique trouvée !\n\n"${data.companyName}" — ${new Date(data.currentDate).toLocaleDateString('fr-FR')}\nCapital: ${Number(data.money).toLocaleString('fr-FR')}€\n\nReprendre cette partie ?`);
      if (!resume) return;
      setCompanyName(data.companyName);
      setFounderName(data.founderName);
      setMoney(data.money);
      setXp(data.xp);
      setDevPoints(data.devPoints);
      setOwned(data.owned);
      setHistory((data.history || []).map((h: any) => ({ ...h, date: new Date(h.date) })));
      setCurrentDate(new Date(data.currentDate));
      setDaysPassed(data.daysPassed);
      setEmployees((data.employees || []).map((e: any) => ({ ...e, hiredDate: new Date(e.hiredDate) })));
      setBrandReputation(data.brandReputation || 50);
      setFanCount(data.fanCount || 0);
      setCompletedMissions(data.completedMissions || []);
      setCompletedMergers(data.completedMergers || 0);
      setTotalCampaigns(data.totalCampaigns || 0);
      setTotalMarketingSpent(data.totalMarketingSpent || 0);
      setProductHistory(data.productHistory || []);
      if (data.stocks) setStocks(data.stocks);
      if (data.savStats) setSavStats(data.savStats);
      if (data.materials) setMaterials(data.materials);
      setShowTutorial(false);
      setGameStarted(true);
    } catch (e) { /* no saved game */ }
  }, []);

  // ─── CONTEXTUAL TIPS ────────────────────────────────────────────────────
  useEffect(() => {
    if (!gameStarted || showTutorial) return;
    
    const showTip = (id: string, message: string, emoji = "💡") => {
      if (shownTips.includes(id)) return;
      setShownTips(prev => [...prev, id]);
      setGuideTip(message);
      setGuideTipEmoji(emoji);
      setTimeout(() => setGuideTip(null), 8000);
    };
    
    // Tips based on game state
    if (daysPassed === 2 && history.length === 0) {
      showTip("first_project", "Allez à l'Atelier pour créer votre première montre ! Commencez simple avec un mouvement mécanique et un boîtier en acier.", "⚙️");
    }
    if (daysPassed === 30 && history.length === 0) {
      showTip("hurry_up", "30 jours déjà ! N'oubliez pas de créer une montre. Le temps passe, mais pas vos factures...", "⏰");
    }
    if (money < 2000 && money > 0 && daysPassed > 10) {
      showTip("low_money", "Attention, votre capital est bas ! Considérez vendre des matières premières ou attendez les revenus de vos ventes.", "⚠️");
    }
    if (playerLevel === 5 && !shownTips.includes("level5")) {
      showTip("level5", "Niveau 5 atteint ! De nouveaux composants sont disponibles. Essayez les boîtiers en bronze ou les bracelets en acier !", "🎉");
    }
    if (history.length === 1 && !shownTips.includes("first_sale")) {
      showTip("first_sale", "Bravo pour votre première vente ! Pensez à investir dans les Upgrades pour améliorer votre atelier et votre marketing.", "🎊");
    }
    if (currentYear >= 1970 && currentYear < 1972 && !shownTips.includes("quartz_era")) {
      showTip("quartz_era", "La crise du Quartz approche ! Les montres Quartz japonaises vont inonder le marché. Adaptez-vous ou résistez avec la qualité !", "⚡");
    }
    if (fanCount >= 500 && !shownTips.includes("fans500")) {
      showTip("fans500", "500 fans ! Votre communauté grandit. Les fans augmentent directement vos ventes. Continuez d'innover !", "⭐");
    }
  }, [daysPassed, gameStarted, showTutorial, history.length, money, playerLevel, fanCount, currentYear, shownTips]);

  // ─── RENDER ─────────────────────────────────────────────────────────────
  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800/90 backdrop-blur-sm border border-slate-700 rounded-xl p-8 max-w-md w-full shadow-2xl">
          <div className="text-center mb-6">
            <div className="text-6xl mb-3">⌚</div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Watch Tycoon
            </h1>
            <p className="text-slate-400 text-sm mt-2">Bâtissez votre empire horloger de 1950 à aujourd'hui</p>
          </div>
          <input
            type="text"
            placeholder="Nom de votre entreprise"
            className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white mb-3 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            value={companyName}
            onChange={e => setCompanyName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Votre nom (PDG)"
            className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white mb-4 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            value={founderName}
            onChange={e => setFounderName(e.target.value)}
          />
          <button
            onClick={() => {
              if (!companyName || !founderName) return alert("Remplissez tous les champs !");
              setGameStarted(true);
            }}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-lg hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-amber-500/25"
          >
            Démarrer l'Aventure
          </button>
          
          <div className="mt-4 border-t border-slate-700 pt-4">
            <button
              onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.json';
                input.onchange = (e: any) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev: any) => {
                    try {
                      const data = JSON.parse(ev.target.result);
                      if (!data.v || !data.companyName) throw new Error("Fichier invalide");
                      setCompanyName(data.companyName);
                      setFounderName(data.founderName);
                      setMoney(data.money);
                      setXp(data.xp);
                      setDevPoints(data.devPoints);
                      setOwned(data.owned);
                      setHistory(data.history?.map((h: any) => ({ ...h, date: new Date(h.date) })) || []);
                      setCurrentDate(new Date(data.currentDate));
                      setDaysPassed(data.daysPassed);
                      setEmployees(data.employees?.map((e: any) => ({ ...e, hiredDate: new Date(e.hiredDate) })) || []);
                      setBrandReputation(data.brandReputation || 50);
                      setFanCount(data.fanCount || 0);
                      setCompletedMissions(data.completedMissions || []);
                      setCompletedMergers(data.completedMergers || 0);
                      setTotalCampaigns(data.totalCampaigns || 0);
                      setTotalMarketingSpent(data.totalMarketingSpent || 0);
                      setProductHistory(data.productHistory || []);
                      if (data.stocks) setStocks(data.stocks);
                      if (data.savStats) setSavStats(data.savStats);
                      if (data.materials) setMaterials(data.materials);
                      setShowTutorial(false); // Skip tutorial on loaded game
                      setGameStarted(true);
                    } catch (err) {
                      alert("❌ Erreur de chargement : fichier invalide");
                    }
                  };
                  reader.readAsText(file);
                };
                input.click();
              }}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-all text-sm"
            >
              📂 Charger une sauvegarde
            </button>
          </div>
          
          <div className="text-center mt-4 space-y-1">
            <p className="text-slate-400 text-sm">Capital de départ : 10 000€</p>
            <p className="text-slate-500 text-xs">Créez des montres, gérez votre atelier, dominez le marché</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-4">
      {/* ─── HEADER ─────────────────────────────────────────────────────── */}
      <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-amber-400">{companyName}</h1>
            <p className="text-slate-300 text-sm">PDG : {founderName} · Ère {currentYear < 1970 ? "Classique" : currentYear < 1990 ? "Quartz" : currentYear < 2010 ? "Renaissance" : "Moderne"}</p>
          </div>
          
          {/* ─── TIME BAR ─────────────────────────────────────────────── */}
          <div className="flex items-center gap-3 bg-slate-700/50 px-4 py-2 rounded-lg">
            <span className="text-sm text-slate-300">{formatDate(currentDate)}</span>
            <div className="flex gap-1">
              <button
                onClick={() => setTimeSpeed("slow")}
                className={`px-3 py-1 rounded text-sm ${timeSpeed === "slow" ? "bg-amber-600" : "bg-slate-600"}`}
              >
                🐌
              </button>
              <button
                onClick={() => setTimeSpeed("normal")}
                className={`px-3 py-1 rounded text-sm ${timeSpeed === "normal" ? "bg-amber-600" : "bg-slate-600"}`}
              >
                ▶️
              </button>
              <button
                onClick={() => setTimeSpeed("fast")}
                className={`px-3 py-1 rounded text-sm ${timeSpeed === "fast" ? "bg-amber-600" : "bg-slate-600"}`}
              >
                ⚡
              </button>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`px-3 py-1 rounded text-sm ${isPaused ? "bg-red-600" : "bg-slate-600"}`}
              >
                {isPaused ? "⏸️" : "⏯️"}
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="text-right">
              <p className="text-slate-400 text-xs">Capital</p>
              <p className="text-xl font-bold text-green-400">{fmt(money)}€</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">Points Dev</p>
              <p className="text-xl font-bold text-purple-400">{devPoints} PD</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">⭐ Fans</p>
              <p className="text-xl font-bold text-pink-400">{fmt(fanCount)}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">Réputation</p>
              <p className="text-xl font-bold text-blue-400">{brandReputation}/100</p>
            </div>
          </div>
        </div>
        
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Niveau {playerLevel} - {title}</span>
              <span className="text-slate-400">{xp} / {xpNext} XP</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 rounded-full" style={{ width: `${xpPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* ─── BUREAU (ÉCRAN PRINCIPAL) ────────────────────────────────── */}
      {screen === "bureau" && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">🏢 Votre Bureau</h2>
          
          {/* ═══ VISUAL BUREAU ═══ */}
          <div className="mb-6">
            <VisualBureau 
              owned={owned}
              companyName={companyName}
              money={money}
              employees={employees}
              playerLevel={playerLevel}
            />
          </div>

          {/* ═══ QUICK DASHBOARD ═══ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-400">En conception</p>
              <p className="text-2xl font-bold text-blue-400">{activeConceptionProjects.length}</p>
              {activeConceptionProjects.length > 0 && (
                <p className="text-xs text-blue-300 truncate">{activeConceptionProjects[0].name}</p>
              )}
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-400">En fabrication</p>
              <p className="text-2xl font-bold text-orange-400">{activeProductionProjects.length}</p>
              {activeProductionProjects.length > 0 && (
                <p className="text-xs text-orange-300 truncate">{activeProductionProjects[0].name}</p>
              )}
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-400">En vente</p>
              <p className="text-2xl font-bold text-green-400">{productsOnSale.length}</p>
              {productsOnSale.length > 0 && (
                <p className="text-xs text-green-300">{fmt(productsOnSale.reduce((s, p) => s + p.totalRevenue, 0))}€ CA</p>
              )}
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-400">Salaires /mois</p>
              <p className="text-2xl font-bold text-red-400">{fmt(employees.reduce((s, emp) => {
                const ed = EMPLOYEES.find(e => e.id === emp.id);
                return s + (ed?.salary || 0);
              }, 0))}€</p>
              <p className="text-xs text-slate-500">{employees.length} employés</p>
            </div>
          </div>

          {/* ═══ ACTIVE ALERTS ═══ */}
          {money < 3000 && money > 0 && (
            <div className="bg-red-900/30 border border-red-600 rounded-lg p-3 mb-4 flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-bold text-red-400">Capital faible !</p>
                <p className="text-sm text-red-300">Vous avez {fmt(money)}€. Attention aux salaires et impôts mensuels.</p>
              </div>
            </div>
          )}
          {activeCampaigns.length > 0 && (
            <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-3 mb-4 flex items-center gap-3">
              <span className="text-2xl">📢</span>
              <div>
                <p className="text-sm text-blue-300">
                  <span className="font-bold">{activeCampaigns.length} campagne{activeCampaigns.length > 1 ? 's' : ''} active{activeCampaigns.length > 1 ? 's' : ''}</span>
                  {' — '}Demande +{Math.round(campaignBonuses.demand * 100)}%
                  {campaignBonuses.prestige > 0 && `, Prestige +${Math.round(campaignBonuses.prestige * 100)}%`}
                </p>
              </div>
            </div>
          )}
          
          {/* Notifications - Bêta-test terminés */}
          {completeBetaProjects.length > 0 && (
            <div className="bg-green-900/30 border border-green-700 rounded-lg p-4 mb-4">
              <h3 className="font-bold text-green-400 mb-2">🎉 Bêta-Test Terminés !</h3>
              {completeBetaProjects.map(proj => {
                const repetitionPenalty = calculateRepetitionPenalty(proj);
                const hasRepetition = repetitionPenalty > 0;
                
                return (
                <div key={proj.id} className="bg-slate-800/50 p-3 rounded mb-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold">{proj.name}</p>
                      <p className="text-sm text-slate-400">{proj.volume} unités prêtes</p>
                      <p className="text-lg font-bold text-amber-400">Note Bêta: {proj.betaScore}/10 ⭐</p>
                      {hasRepetition && (
                        <p className="text-sm text-orange-400 font-bold mt-1">
                          ⚠️ Produit similaire détecté ! Pénalité: -{repetitionPenalty} sentiment
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => launchProject(proj)}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded font-bold"
                    >
                      Lancer sur le Marché
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          )}

          {/* Projets en conception */}
          {activeConceptionProjects.length > 0 && (
            <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4 mb-4">
              <h3 className="font-bold text-blue-400 mb-2">🎨 Phase de Conception</h3>
              {activeConceptionProjects.map(proj => (
                <div key={proj.id} className="bg-slate-800/50 p-3 rounded mb-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold">{proj.name}</p>
                      <p className="text-sm text-slate-400">Complexité : {proj.complexity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-400">{proj.daysLeft} jours restants</p>
                      <div className="w-32 bg-slate-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                          style={{ width: `${((proj.totalConceptionDays - proj.daysLeft) / proj.totalConceptionDays) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Projets en fabrication */}
          {activeProductionProjects.length > 0 && (
            <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-4 mb-4">
              <h3 className="font-bold text-orange-400 mb-2">🏭 Phase de Fabrication</h3>
              {activeProductionProjects.map(proj => (
                <div key={proj.id} className="bg-slate-800/50 p-3 rounded mb-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold">{proj.name}</p>
                      <p className="text-sm text-slate-400">{proj.volume} unités</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-orange-400">{proj.daysLeft} jours restants</p>
                      <div className="w-32 bg-slate-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full"
                          style={{ width: `${((proj.productionTime - proj.daysLeft) / proj.productionTime) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Projets en bêta-test */}
          {activeBetaProjects.length > 0 && (
            <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4 mb-4">
              <h3 className="font-bold text-yellow-400 mb-2">🧪 Phase de Bêta-Test</h3>
              {activeBetaProjects.map(proj => (
                <div key={proj.id} className="bg-slate-800/50 p-3 rounded mb-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold">{proj.name}</p>
                      <p className="text-sm text-slate-400">Testeurs: {proj.betaRatings.length}/7 avis</p>
                      <p className="text-lg font-bold text-amber-400">Note actuelle: {proj.betaScore}/10</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-yellow-400">{proj.betaDaysLeft} jours restants</p>
                      <div className="w-32 bg-slate-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-gradient-to-r from-yellow-500 to-amber-500 h-2 rounded-full"
                          style={{ width: `${((7 - proj.betaDaysLeft) / 7) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Produits en vente */}
          {productsOnSale.length > 0 && (
            <div className="bg-purple-900/30 border border-purple-700 rounded-lg p-4 mb-4">
              <h3 className="font-bold text-purple-400 mb-2">🏪 Produits en Vente</h3>
              {productsOnSale.map(prod => (
                <div key={prod.id} className="bg-slate-800/50 p-3 rounded mb-2">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="font-bold">{prod.name}</p>
                      <p className="text-sm text-slate-400">Prix : {prod.price}€/unité</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-400">{fmt(prod.totalRevenue)}€</p>
                      <p className="text-xs text-slate-400">Revenus à ce jour</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-sm mb-2">
                    <div>
                      <p className="text-slate-400">Vendues</p>
                      <p className="font-bold text-green-400">{prod.unitsSold}/{prod.volume}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Restantes</p>
                      <p className="font-bold text-orange-400">{prod.unitsLeft}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Jours restants</p>
                      <p className="font-bold text-purple-400">{prod.daysLeft}/{prod.totalDays}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Sentiment 💭</p>
                      <p className="font-bold text-blue-400">{prod.customerSentiment || 0}/100</p>
                    </div>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                      style={{ width: `${(prod.unitsSold / prod.volume) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Boutons Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button
              onClick={() => setScreen("atelier")}
              className="bg-gradient-to-br from-orange-600 to-red-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">⚙️</div>
              <div className="font-bold text-lg">Atelier</div>
              <div className="text-sm opacity-80">Créer une montre</div>
            </button>

            <button
              onClick={() => setScreen("upgrades")}
              className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">🔧</div>
              <div className="font-bold text-lg">Upgrades</div>
              <div className="text-sm opacity-80">Améliorations</div>
            </button>

            <button
              onClick={() => setScreen("equipe")}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">👥</div>
              <div className="font-bold text-lg">Équipe</div>
              <div className="text-sm opacity-80">Employés ({employees.length})</div>
            </button>

            <button
              onClick={() => setScreen("marche")}
              className="bg-gradient-to-br from-green-600 to-emerald-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">📈</div>
              <div className="font-bold text-lg">Marché</div>
              <div className="text-sm opacity-80">Trading & Rachats</div>
            </button>

            <button
              onClick={() => setScreen("marketing")}
              className="bg-gradient-to-br from-pink-600 to-rose-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">📢</div>
              <div className="font-bold text-lg">Marketing</div>
              <div className="text-sm opacity-80">Campagnes</div>
            </button>

            <button
              onClick={() => setScreen("anciens_projets")}
              className="bg-gradient-to-br from-amber-600 to-yellow-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">📜</div>
              <div className="font-bold text-lg">Anciens Projets</div>
              <div className="text-sm opacity-80">{history.length} projets</div>
            </button>

            <button
              onClick={() => setScreen("sav")}
              className="bg-gradient-to-br from-red-600 to-orange-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">🔧</div>
              <div className="font-bold text-lg">SAV & Réparations</div>
              <div className="text-sm opacity-80">{repairQueue.length} en attente</div>
            </button>

            <button
              onClick={() => setScreen("trading")}
              className="bg-gradient-to-br from-yellow-600 to-orange-600 p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-2">💎</div>
              <div className="font-bold text-lg">Trading Matières</div>
              <div className="text-sm opacity-80">Acier, Or, Titane...</div>
            </button>

            <button
              onClick={() => setScreen("missions")}
              className="bg-gradient-to-br from-indigo-600 to-violet-600 p-6 rounded-xl hover:scale-105 transition-transform relative"
            >
              <div className="text-5xl mb-2">🏆</div>
              <div className="font-bold text-lg">Missions</div>
              <div className="text-sm opacity-80">{completedMissions.length}/{MISSIONS.length} complétées</div>
              {completedMissions.length < MISSIONS.length && MISSIONS.some(m => !completedMissions.includes(m.id) && m.check({
                money, history, playerLevel, employees, owned, fanCount, brandReputation, completedMergers, totalCampaigns, currentYear: currentDate.getFullYear()
              })) && (
                <div className="absolute top-2 right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>
          </div>

          {/* Save / Load */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => {
                const saveData = {
                  v: 2, companyName, founderName, money, xp, devPoints, owned, history,
                  currentDate: currentDate.toISOString(), daysPassed, employees, brandReputation,
                  fanCount, completedMissions, completedMergers, totalCampaigns,
                  totalMarketingSpent, productHistory, stocks, savStats,
                  materials, selMov, selCase, selBra, selGlass, selHands, selCrown,
                  selLogo, selDialColor, selCaseShape, selCaseQuality, selLED,
                };
                const json = JSON.stringify(saveData);
                const blob = new Blob([json], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${companyName.replace(/\s+/g, '_')}_save.json`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="px-6 py-3 bg-emerald-700 hover:bg-emerald-600 rounded-lg font-bold flex items-center gap-2"
            >
              💾 Sauvegarder
            </button>
            <button
              onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.json';
                input.onchange = (e: any) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev: any) => {
                    try {
                      const data = JSON.parse(ev.target.result);
                      if (!data.v || !data.companyName) throw new Error("Fichier invalide");
                      setCompanyName(data.companyName);
                      setFounderName(data.founderName);
                      setMoney(data.money);
                      setXp(data.xp);
                      setDevPoints(data.devPoints);
                      setOwned(data.owned);
                      setHistory(data.history?.map((h: any) => ({ ...h, date: new Date(h.date) })) || []);
                      setCurrentDate(new Date(data.currentDate));
                      setDaysPassed(data.daysPassed);
                      setEmployees(data.employees?.map((e: any) => ({ ...e, hiredDate: new Date(e.hiredDate) })) || []);
                      setBrandReputation(data.brandReputation || 50);
                      setFanCount(data.fanCount || 0);
                      setCompletedMissions(data.completedMissions || []);
                      setCompletedMergers(data.completedMergers || 0);
                      setTotalCampaigns(data.totalCampaigns || 0);
                      setTotalMarketingSpent(data.totalMarketingSpent || 0);
                      setProductHistory(data.productHistory || []);
                      if (data.stocks) setStocks(data.stocks);
                      if (data.savStats) setSavStats(data.savStats);
                      if (data.materials) setMaterials(data.materials);
                      alert("✅ Sauvegarde chargée avec succès !");
                    } catch (err) {
                      alert("❌ Erreur de chargement : fichier invalide");
                    }
                  };
                  reader.readAsText(file);
                };
                input.click();
              }}
              className="px-6 py-3 bg-blue-700 hover:bg-blue-600 rounded-lg font-bold flex items-center gap-2"
            >
              📂 Charger
            </button>
          </div>
        </div>
      )}

      {/* ─── ATELIER ──────────────────────────────────────────────────── */}
      {screen === "atelier" && (
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">⚙️ Atelier de Création</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Colonne principale : Configuration */}
            <div className="lg:col-span-2">
              {/* Steps */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
            <div className="flex justify-between mb-6">
              {["Mouvement", "Boîtier", "Cadran", "Bracelet", "Extras", "Final"].map((step, i) => (
                <div
                  key={i}
                  className={`flex-1 text-center pb-2 border-b-4 ${i === atelierStep ? "border-amber-500 text-amber-400" : "border-slate-600 text-slate-500"}`}
                >
                  {step}
                </div>
              ))}
            </div>

            {/* Step 0: Mouvement */}
            {atelierStep === 0 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Choisir le Mouvement</h3>
                <div className="grid grid-cols-2 gap-3">
                  {availableMovements.map(m => (
                    <div
                      key={m.id}
                      onClick={() => setSelMov(m.id)}
                      className={`p-4 rounded-lg cursor-pointer border-2 ${selMov === m.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold">{m.icon} {m.name}</p>
                          <p className="text-sm text-slate-400">Q:{m.quality} P:{m.prestige}</p>
                        </div>
                        <p className="text-green-400 font-bold">{m.cost}€</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setAtelierStep(1)}
                  className="mt-6 w-full py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-bold"
                >
                  Suivant →
                </button>
              </div>
            )}

            {/* Step 1: Boîtier */}
            {atelierStep === 1 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Choisir le Boîtier</h3>
                
                <h4 className="text-lg font-bold mb-2">Matériau</h4>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {availableCases.map(c => (
                    <div
                      key={c.id}
                      onClick={() => setSelCase(c.id)}
                      className={`p-4 rounded-lg cursor-pointer border-2 ${selCase === c.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold">{c.name}</p>
                          <div className="w-6 h-6 rounded" style={{ backgroundColor: c.color }} />
                        </div>
                        <p className="text-green-400 font-bold">{c.cost}€</p>
                      </div>
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Forme du Boîtier</h4>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {availableCaseShapes.map(cs => (
                    <div
                      key={cs.id}
                      onClick={() => setSelCaseShape(cs.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selCaseShape === cs.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-1">{cs.icon}</div>
                        <p className="font-bold text-sm">{cs.name}</p>
                        {cs.cost > 0 && <p className="text-green-400 text-xs">+{cs.cost}€</p>}
                      </div>
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Qualité de Finition</h4>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {availableCaseQualities.map(cq => (
                    <div
                      key={cq.id}
                      onClick={() => setSelCaseQuality(cq.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selCaseQuality === cq.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{cq.name}</p>
                      {cq.cost && <p className="text-green-400 text-sm">+{cq.cost}€</p>}
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Verre</h4>
                <div className="grid grid-cols-2 gap-3">
                  {availableGlasses.map(g => (
                    <div
                      key={g.id}
                      onClick={() => setSelGlass(g.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selGlass === g.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{g.name}</p>
                      <p className="text-green-400 text-sm">{g.cost}€</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setAtelierStep(0)}
                    className="flex-1 py-3 bg-slate-600 hover:bg-slate-700 rounded-lg font-bold"
                  >
                    ← Retour
                  </button>
                  <button
                    onClick={() => setAtelierStep(2)}
                    className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-bold"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Cadran */}
            {atelierStep === 2 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Personnaliser le Cadran</h3>
                
                <h4 className="text-lg font-bold mb-2">Couleur du Cadran</h4>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {availableDialColors.map(dc => (
                    <div
                      key={dc.id}
                      onClick={() => setSelDialColor(dc.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selDialColor === dc.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{dc.name}</p>
                      {dc.cost > 0 && <p className="text-green-400 text-sm">+{dc.cost}€</p>}
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Type d'Aiguilles</h4>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {availableHands.map(h => (
                    <div
                      key={h.id}
                      onClick={() => setSelHands(h.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selHands === h.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{h.name}</p>
                      <p className="text-green-400 text-sm">{h.cost}€</p>
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Couronne</h4>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {availableCrowns.map(cr => (
                    <div
                      key={cr.id}
                      onClick={() => setSelCrown(cr.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selCrown === cr.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{cr.name}</p>
                      <p className="text-green-400 text-sm">{cr.cost}€</p>
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Logo</h4>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {availableLogos.map(lg => (
                    <div
                      key={lg.id}
                      onClick={() => setSelLogo(lg.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selLogo === lg.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{lg.name}</p>
                      <p className="text-green-400 text-sm">{lg.cost}€</p>
                    </div>
                  ))}
                </div>

                <h4 className="text-lg font-bold mb-2">Texte sur le Cadran</h4>
                <input
                  type="text"
                  value={selDialText}
                  onChange={(e) => setSelDialText(e.target.value)}
                  placeholder={`Ex: ${companyName || "Votre Marque"}`}
                  maxLength={25}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white mb-6 focus:border-amber-500 focus:outline-none"
                />

                <h4 className="text-lg font-bold mb-2">Options Lumineuses</h4>
                <div className="grid grid-cols-2 gap-3">
                  {availableLEDs.map(led => (
                    <div
                      key={led.id}
                      onClick={() => setSelLED(led.id)}
                      className={`p-3 rounded-lg cursor-pointer border-2 ${selLED === led.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <p className="font-bold">{led.name}</p>
                      {led.cost > 0 && <p className="text-green-400 text-sm">{led.cost}€</p>}
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setAtelierStep(1)}
                    className="flex-1 py-3 bg-slate-600 hover:bg-slate-700 rounded-lg font-bold"
                  >
                    ← Retour
                  </button>
                  <button
                    onClick={() => setAtelierStep(3)}
                    className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-bold"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Bracelet */}
            {atelierStep === 3 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Choisir le Bracelet</h3>
                <div className="grid grid-cols-2 gap-3">
                  {availableBracelets.map(b => (
                    <div
                      key={b.id}
                      onClick={() => setSelBra(b.id)}
                      className={`p-4 rounded-lg cursor-pointer border-2 ${selBra === b.id ? "border-amber-500 bg-amber-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold">{b.icon} {b.name}</p>
                          <p className="text-sm text-slate-400">Q:{b.quality} P:{b.prestige}</p>
                        </div>
                        <p className="text-green-400 font-bold">{b.cost}€</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setAtelierStep(2)}
                    className="flex-1 py-3 bg-slate-600 hover:bg-slate-700 rounded-lg font-bold"
                  >
                    ← Retour
                  </button>
                  <button
                    onClick={() => setAtelierStep(4)}
                    className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-bold"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Extras */}
            {atelierStep === 4 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Fonctions & Extras</h3>
                <p className="text-slate-400 mb-4 text-sm">Sélectionnez les options supplémentaires (optionnel)</p>
                <div className="grid grid-cols-2 gap-3">
                  {availableExtras.map(e => (
                    <div
                      key={e.id}
                      onClick={() => toggleExtra(e.id)}
                      className={`p-4 rounded-lg cursor-pointer border-2 ${selExtras.includes(e.id) ? "border-green-500 bg-green-900/30" : "border-slate-600 bg-slate-700/50"}`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold">{e.name}</p>
                          <p className="text-xs text-slate-400">Complexité: +{e.complexity || 0}</p>
                        </div>
                        <p className="text-green-400 font-bold">{e.cost}€</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setAtelierStep(3)}
                    className="flex-1 py-3 bg-slate-600 hover:bg-slate-700 rounded-lg font-bold"
                  >
                    ← Retour
                  </button>
                  <button
                    onClick={() => setAtelierStep(5)}
                    className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-bold"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Final */}
            {atelierStep === 5 && (() => {
              // ─── PRE-LAUNCH ANALYSIS ──────────────────────────────────
              const launchPrice = parseInt(price) || idealPrice;
              const priceRatio = launchPrice / (unitCost * 2.5);
              const qualityPerPrice = finalQuality / Math.max(1, launchPrice);
              const isOverpriced = launchPrice > unitCost * 5 && finalQuality < 30;
              
              let demandLabel = "", demandColor = "", demandIcon = "";
              if (priceRatio < 0.6) { demandLabel = "Demande très forte"; demandColor = "text-green-400"; demandIcon = "🔥"; }
              else if (priceRatio < 1.0) { demandLabel = "Bonne demande"; demandColor = "text-green-400"; demandIcon = "📈"; }
              else if (priceRatio < 1.5) { demandLabel = "Demande modérée"; demandColor = "text-yellow-400"; demandIcon = "📊"; }
              else if (priceRatio < 2.5) { demandLabel = "Demande faible"; demandColor = "text-orange-400"; demandIcon = "📉"; }
              else { demandLabel = "Risque d'échec élevé"; demandColor = "text-red-400"; demandIcon = "⚠️"; }

              let qpLabel = "", qpColor = "";
              if (qualityPerPrice > 0.2) { qpLabel = "Excellent rapport Q/P"; qpColor = "text-green-400"; }
              else if (qualityPerPrice > 0.1) { qpLabel = "Bon rapport Q/P"; qpColor = "text-green-400"; }
              else if (qualityPerPrice > 0.05) { qpLabel = "Rapport Q/P correct"; qpColor = "text-yellow-400"; }
              else { qpLabel = "Rapport Q/P faible"; qpColor = "text-red-400"; }

              let segmentLabel = "";
              if (launchPrice < 100) segmentLabel = "🎯 Entrée de gamme — Grand public";
              else if (launchPrice < 500) segmentLabel = "⭐ Milieu de gamme — Passionnés";
              else if (launchPrice < 2000) segmentLabel = "👑 Premium — Collectionneurs";
              else if (launchPrice < 10000) segmentLabel = "💎 Luxe — Élite";
              else segmentLabel = "🏆 Haute Horlogerie — Ultra-riches";

              const repetitionPenalty = calculateRepetitionPenalty({ movementId: selMov, caseId: selCase });
              const hasSynergy = activeSynergies.length > 0;
              
              return (
              <div>
                <h3 className="text-xl font-bold mb-4">Finaliser la Collection</h3>
                
                {/* Recap compact */}
                <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
                  <h4 className="font-bold mb-2">Récapitulatif</h4>
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div className="text-center bg-slate-800/50 rounded p-2">
                      <p className="text-slate-400 text-xs">Coût unit.</p>
                      <p className="font-bold text-green-400">{unitCost}€</p>
                    </div>
                    <div className="text-center bg-slate-800/50 rounded p-2">
                      <p className="text-slate-400 text-xs">Qualité</p>
                      <p className="font-bold text-blue-400">{finalQuality}</p>
                    </div>
                    <div className="text-center bg-slate-800/50 rounded p-2">
                      <p className="text-slate-400 text-xs">Prestige</p>
                      <p className="font-bold text-purple-400">{finalPrestige}</p>
                    </div>
                    <div className="text-center bg-slate-800/50 rounded p-2">
                      <p className="text-slate-400 text-xs">Complexité</p>
                      <p className="font-bold text-orange-400">{complexity}</p>
                    </div>
                    <div className="text-center bg-slate-800/50 rounded p-2">
                      <p className="text-slate-400 text-xs">Conception</p>
                      <p className="font-bold text-blue-400">{conceptionTime}j</p>
                    </div>
                    <div className="text-center bg-slate-800/50 rounded p-2">
                      <p className="text-slate-400 text-xs">Fabrication</p>
                      <p className="font-bold text-orange-400">{productionTime}j</p>
                    </div>
                  </div>
                  {hasSynergy && (
                    <div className="mt-3 bg-green-900/30 border border-green-700 rounded p-2">
                      <p className="text-xs text-green-400 font-bold mb-1">✨ Synergies actives :</p>
                      {activeSynergies.map((s: any, i: number) => (
                        <p key={i} className="text-xs text-green-300">• {s.label} (+{s.bonus} pts)</p>
                      ))}
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  placeholder="Nom de la collection"
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white mb-3 focus:border-amber-500 focus:outline-none"
                  value={colName}
                  onChange={e => setColName(e.target.value)}
                />

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="text-sm text-slate-400">Quantité</label>
                    <input type="number" className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                      value={volume} onChange={e => setVolume(Math.min(maxVolume, Math.max(1, parseInt(e.target.value) || 1)))} max={maxVolume} />
                    <p className="text-xs text-slate-500 mt-1">Max: {maxVolume}</p>
                  </div>
                  <div>
                    <label className="text-sm text-slate-400">Prix unitaire</label>
                    <input type="number" className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
                      value={price} onChange={e => setPrice(e.target.value)} placeholder={`${idealPrice}`} />
                    <p className="text-xs text-slate-500 mt-1">Recommandé: {idealPrice}€</p>
                  </div>
                </div>

                {/* ═══ PRE-LAUNCH ANALYSIS ═══ */}
                <div className="bg-slate-800/80 border border-slate-600 rounded-xl p-4 mb-4">
                  <h4 className="font-bold text-sm text-slate-300 mb-3">📊 Analyse Pré-Lancement</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Demande estimée</span>
                      <span className={`font-bold ${demandColor}`}>{demandIcon} {demandLabel}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Rapport Qualité/Prix</span>
                      <span className={`font-bold ${qpColor}`}>{qpLabel}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Segment visé</span>
                      <span className="font-bold text-slate-200">{segmentLabel}</span>
                    </div>
                    {repetitionPenalty > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Originalité</span>
                        <span className="font-bold text-orange-400">⚠️ Produit similaire récent (-{repetitionPenalty})</span>
                      </div>
                    )}
                    {activeCampaigns.length > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Marketing actif</span>
                        <span className="font-bold text-green-400">📢 +{Math.round(campaignBonuses.demand * 100)}% demande</span>
                      </div>
                    )}
                    {isOverpriced && (
                      <div className="bg-red-900/40 border border-red-600 rounded p-2 mt-2">
                        <p className="text-red-400 text-xs font-bold">🚨 DANGER : Prix trop élevé pour cette qualité ! Risque de rejet total.</p>
                      </div>
                    )}
                    {priceRatio < 0.5 && finalQuality > 50 && (
                      <div className="bg-green-900/40 border border-green-600 rounded p-2 mt-2">
                        <p className="text-green-400 text-xs font-bold">💎 Excellent choix ! Très bon rapport qualité/prix, demande forte attendue.</p>
                      </div>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-2 mb-4 cursor-pointer">
                  <input type="checkbox" checked={withAd} onChange={e => setWithAd(e.target.checked)} className="w-5 h-5" />
                  <span className="text-sm">📢 Campagne Publicitaire (+15% demande, +{Math.round(totalCost * 0.2)}€)</span>
                </label>

                <div className="bg-amber-900/30 border border-amber-700 rounded-lg p-4 mb-4">
                  <p className="text-lg">Coût Total: <span className="font-bold text-amber-400">{fmt(totalCost + (withAd ? Math.round(totalCost * 0.2) : 0))}€</span></p>
                  <p className="text-sm text-slate-400">Budget disponible: {fmt(money)}€</p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setAtelierStep(4)} className="flex-1 py-3 bg-slate-600 hover:bg-slate-700 rounded-lg font-bold">← Retour</button>
                  <button onClick={startProject} className="flex-1 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold">🚀 Lancer la Production</button>
                </div>
              </div>
              );
            })()}
          </div>
        </div>

        {/* Colonne de droite : Prévisualisation */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 sticky top-4">
            <h3 className="text-xl font-bold mb-4 text-center">👁️ Prévisualisation</h3>
            
            <WatchPreview 
              caseColor={CASES.find(c => c.id === selCase)?.color || "#94a3b8"}
              dialColor={selDialColor}
              handsType={selHands}
              braceletColor={selBra}
              dialText={selDialText || companyName}
              caseMaterial={selCase}
              caseFinish={selCaseQuality}
              braceletType={selBra}
              collectionStyle={selCollectionStyle}
              qualityScore={totalQuality}
              prestigeScore={totalPrestige}
              size="lg"
            />
            
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Mouvement:</span>
                <span className="font-bold">{MOVEMENTS.find(m => m.id === selMov)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Boîtier:</span>
                <span className="font-bold">{CASES.find(c => c.id === selCase)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Forme:</span>
                <span className="font-bold">{CASE_SHAPES.find(cs => cs.id === selCaseShape)?.icon} {CASE_SHAPES.find(cs => cs.id === selCaseShape)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Cadran:</span>
                <span className="font-bold">{DIAL_COLORS.find(d => d.id === selDialColor)?.name}</span>
              </div>
              {selDialText && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Texte:</span>
                  <span className="font-bold italic">"{selDialText}"</span>
                </div>
              )}
              {selLED !== "none" && (
                <div className="flex justify-between">
                  <span className="text-slate-400">LED:</span>
                  <span className="font-bold">{LED_OPTIONS.find(led => led.id === selLED)?.name}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Bracelet:</span>
                <span className="font-bold">{BRACELETS.find(b => b.id === selBra)?.name}</span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-600">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-blue-900/30 border border-blue-700 rounded p-2 text-center">
                  <p className="text-slate-400 text-xs">Qualité</p>
                  <p className="font-bold text-blue-400">{totalQuality}</p>
                </div>
                <div className="bg-purple-900/30 border border-purple-700 rounded p-2 text-center">
                  <p className="text-slate-400 text-xs">Prestige</p>
                  <p className="font-bold text-purple-400">{totalPrestige}</p>
                </div>
                <div className="bg-orange-900/30 border border-orange-700 rounded p-2 text-center">
                  <p className="text-slate-400 text-xs">Complexité</p>
                  <p className="font-bold text-orange-400">{complexity}</p>
                </div>
                <div className="bg-green-900/30 border border-green-700 rounded p-2 text-center">
                  <p className="text-slate-400 text-xs">Coût unit.</p>
                  <p className="font-bold text-green-400">{unitCost}€</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
      )}

      {/* ─── UPGRADES ─────────────────────────────────────────────────── */}
      {screen === "upgrades" && (
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">🔧 Upgrades</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          <div className="space-y-4">
            {UPGRADE_CATEGORIES.map(cat => (
              <div key={cat.cat} className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <h3 className="text-xl font-bold mb-3">{cat.icon} {cat.cat}</h3>
                <div className="grid gap-2">
                  {cat.upgrades.map(up => {
                    const isOwned = owned.includes(up.id);
                    const canBuy = canBuyUpgrade(up);
                    return (
                      <div
                        key={up.id}
                        className={`p-3 rounded-lg border-2 ${isOwned ? "border-green-600 bg-green-900/20" : canBuy ? "border-amber-500 bg-slate-700" : "border-slate-600 bg-slate-700/50 opacity-50"}`}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-bold">{up.name}</p>
                            <p className="text-sm text-slate-400">{up.desc}</p>
                          </div>
                          <div className="text-right">
                            {isOwned ? (
                              <span className="text-green-400 font-bold">✓ Acheté</span>
                            ) : (
                              <div>
                                <p className="text-green-400 font-bold">{fmt(up.cost)}€</p>
                                <p className="text-purple-400 text-sm">{up.dpCost || 0} PD</p>
                                {canBuy && (
                                  <button
                                    onClick={() => buyUpgrade(up)}
                                    className="mt-1 px-3 py-1 bg-amber-600 hover:bg-amber-700 rounded text-sm"
                                  >
                                    Acheter
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── ÉQUIPE ───────────────────────────────────────────────────── */}
      {screen === "equipe" && (
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">👥 Gestion de l'Équipe</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 mb-4">
            <h3 className="text-xl font-bold mb-4">Employés Actuels ({employees.length})</h3>
            {employees.length === 0 ? (
              <p className="text-slate-400">Aucun employé pour le moment</p>
            ) : (
              <div className="space-y-2">
                {employees.map((emp, i) => {
                  const empData = EMPLOYEES.find(e => e.id === emp.id);
                  return (
                    <div key={i} className="bg-slate-700/50 p-3 rounded-lg flex justify-between">
                      <div>
                        <p className="font-bold">{empData?.name}</p>
                        <p className="text-sm text-slate-400">Salaire: {empData?.salary}€/mois</p>
                      </div>
                      <p className="text-slate-400 text-sm">Recruté le {formatDate(emp.hiredDate)}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">Recruter</h3>
            <div className="grid gap-3">
              {EMPLOYEES.map(emp => {
                const isHired = employees.some(e => e.id === emp.id);
                const canHire = !isHired && money >= emp.cost;
                return (
                  <div
                    key={emp.id}
                    className={`p-4 rounded-lg border-2 ${isHired ? "border-green-600 bg-green-900/20" : canHire ? "border-slate-600 bg-slate-700" : "border-slate-600 bg-slate-700/50 opacity-50"}`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold">{emp.name}</p>
                        <p className="text-sm text-slate-400">Salaire: {emp.salary}€/mois</p>
                        <p className="text-xs text-slate-500">
                          {emp.productionBonus && `Production +${emp.productionBonus * 100}% `}
                          {emp.qualityBonus && `Qualité +${emp.qualityBonus * 100}% `}
                          {emp.prestigeBonus && `Prestige +${emp.prestigeBonus * 100}% `}
                        </p>
                      </div>
                      <div className="text-right">
                        {isHired ? (
                          <span className="text-green-400 font-bold">✓ Recruté</span>
                        ) : (
                          <div>
                            <p className="text-green-400 font-bold">{fmt(emp.cost)}€</p>
                            {canHire && (
                              <button
                                onClick={() => hireEmployee(emp.id)}
                                className="mt-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
                              >
                                Recruter
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ─── MARCHÉ ───────────────────────────────────────────────────── */}
      {screen === "marche" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">📈 Marché Boursier</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          {/* Actualités du marché */}
          {stockNews.length > 0 && (
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 mb-4">
              <h3 className="text-xl font-bold mb-3">📰 Actualités du Marché</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {stockNews.map(news => (
                  <div 
                    key={news.id} 
                    className={`p-2 rounded-lg ${
                      news.type === 'success' ? 'bg-green-900/30 border border-green-700' :
                      news.type === 'danger' ? 'bg-red-900/30 border border-red-700' :
                      'bg-blue-900/30 border border-blue-700'
                    }`}
                  >
                    <p className="text-sm font-bold">{news.message}</p>
                    <p className="text-xs text-slate-400">{news.company}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {competitorData.map(comp => {
              const owned = stocks[comp.name] || { shares: 0, avgPrice: 0 };
              const ownershipPct = (owned.shares / comp.totalShares) * 100;
              const canMerge = ownershipPct >= 50;
              const availableShares = comp.totalShares - owned.shares;

              return (
                <div key={comp.name} className={`bg-slate-800/80 border ${comp.isPlayer ? 'border-green-500 border-2' : 'border-slate-700'} rounded-xl p-4`}>
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h3 className="text-xl font-bold" style={{ color: comp.color }}>
                        {comp.name} {comp.isPlayer && '👑'}
                      </h3>
                      {!comp.isPlayer && (() => {
                        const compInfo = COMPETITORS.find(c => c.name === comp.name);
                        return compInfo ? (
                          <div>
                            <p className="text-xs text-slate-500">{compInfo.desc}</p>
                            <span className="inline-block text-xs bg-slate-700 border border-slate-600 px-2 py-0.5 rounded-full mt-1 text-slate-300">{compInfo.specialty}</span>
                          </div>
                        ) : null;
                      })()}
                      <p className="text-sm text-slate-400 mt-1">Valorisation: {fmt(comp.marketCap)}€</p>
                      {!comp.isPlayer && (
                        <p className="text-sm text-emerald-400">📊 Disponibles: {fmt(availableShares)}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">{comp.stockPrice}€</p>
                      <p className="text-sm text-slate-400">par action</p>
                      {comp.priceChangePct !== undefined && (
                        <p className={`text-sm font-bold ${comp.priceChangePct >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {comp.priceChangePct >= 0 ? '▲' : '▼'} {Math.abs(comp.priceChangePct).toFixed(2)}% 
                          <span className="text-xs ml-1">
                            ({comp.priceChange >= 0 ? '+' : ''}{comp.priceChange}€)
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  {comp.isPlayer && (
                    <div className="bg-green-900/30 border border-green-700 rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-green-400">✨ Votre Entreprise</p>
                          <p className="text-sm text-slate-400">Cette entreprise vous appartient à 100%</p>
                          <p className="text-xs text-emerald-300 mt-1">💰 Valorisation = Capital × 10</p>
                        </div>
                        {comp.stockPrice >= 100 && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Split d'actions 2:1\n\nCela va multiplier le nombre d'actions par 2 et diviser le prix par 2.\n\nAvant: ${fmt(comp.totalShares)} actions à ${comp.stockPrice}€\nAprès: ${fmt(comp.totalShares * 2)} actions à ${(comp.stockPrice / 2).toFixed(2)}€\n\nContinuer?`)) {
                                splitShares(2);
                              }
                            }}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm font-bold whitespace-nowrap"
                            title="Le prix de l'action est élevé. Vous pouvez faire un split pour le rendre plus accessible."
                          >
                            📊 Split 2:1
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {owned.shares > 0 && !comp.isPlayer && (
                    <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-3 mb-3">
                      <p className="font-bold">Vos Actions: {fmt(owned.shares)} ({ownershipPct.toFixed(1)}%)</p>
                      <p className="text-sm text-slate-400">Prix moyen d'achat: {owned.avgPrice.toFixed(2)}€</p>
                      {canMerge && (
                        <button
                          onClick={() => mergeCompany(comp.name)}
                          className="mt-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded font-bold"
                        >
                          🤝 Fusionner / Filiale
                        </button>
                      )}
                    </div>
                  )}

                  {!comp.isPlayer && (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Quantité"
                        className="flex-1 px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white"
                        id={`qty_${comp.name}`}
                        defaultValue="10"
                      />
                      <button
                        onClick={() => {
                          const qty = parseInt((document.getElementById(`qty_${comp.name}`) as HTMLInputElement).value) || 0;
                          buyShares(comp.name, qty);
                        }}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded font-bold"
                      >
                        Acheter
                      </button>
                      {owned.shares > 0 && (
                        <button
                          onClick={() => {
                            const qty = parseInt((document.getElementById(`qty_${comp.name}`) as HTMLInputElement).value) || 0;
                            sellShares(comp.name, qty);
                          }}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded font-bold"
                        >
                          Vendre
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── HISTORIQUE ───────────────────────────────────────────────── */}
      {screen === "historique" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">📜 Historique des Lancements</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          {history.length === 0 ? (
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 text-center text-slate-400">
              Aucun lancement pour le moment
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((h, i) => (
                <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold">{h.name}</h3>
                      <p className="text-sm text-slate-400">{formatDate(h.date)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">{fmt(h.profit)}€</p>
                      <p className="text-sm text-slate-400">Bénéfice</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-sm">
                    <div>
                      <p className="text-slate-400">Vendues</p>
                      <p className="font-bold">{h.unitsSold}/{h.volume} ({h.soldPct}%)</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Prix</p>
                      <p className="font-bold">{h.price}€</p>
                    </div>
                    <div>
                      <p className="text-slate-400">XP</p>
                      <p className="font-bold text-blue-400">+{h.xpGain}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">PD</p>
                      <p className="font-bold text-purple-400">+{h.dpGain}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── MARKETING ────────────────────────────────────────────────── */}
      {screen === "marketing" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">📢 Marketing</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          {/* Événement historique actif */}
          {activeHistoricalEvent && (
            <div className={`bg-${activeHistoricalEvent.color || 'blue'}-900/30 border border-${activeHistoricalEvent.color || 'blue'}-700 rounded-xl p-4 mb-6`}
              style={{ background: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(59, 130, 246, 0.4)' }}
            >
              <h3 className="text-xl font-bold mb-2">{activeHistoricalEvent.icon} {activeHistoricalEvent.name} ({activeHistoricalEvent.year})</h3>
              <p className="text-slate-300">{activeHistoricalEvent.desc}</p>
              <p className="text-sm text-slate-400 mt-1">Expire en : {activeHistoricalEvent.expiryYear}</p>
            </div>
          )}

          {/* Système de Fans */}
          <div className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-700 rounded-xl p-6 mb-6">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              ⭐ Fans
              <span className="text-3xl font-bold text-pink-400">{fmt(fanCount)}</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 border border-slate-600 rounded-lg p-4">
                <h4 className="font-bold mb-2 text-pink-400">📈 Comment gagner des fans</h4>
                <div className="text-sm text-slate-300 space-y-1">
                  <p>✅ Produits de haute qualité et prestige</p>
                  <p>✅ Bonnes notes bêta-testeurs</p>
                  <p>✅ Campagnes marketing actives</p>
                  <p>✅ Diversifier vos modèles (éviter la répétition)</p>
                </div>
              </div>
              <div className="bg-slate-800/50 border border-slate-600 rounded-lg p-4">
                <h4 className="font-bold mb-2 text-blue-400">🚀 Impact actuel</h4>
                <div className="text-sm text-slate-300 space-y-1">
                  <p>💰 Multiplicateur ventes : +{Math.round(Math.min(150, (fanCount / 5000) * 100))}%</p>
                  <p>📊 Sentiment client : +{Math.round(Math.min(30, (fanCount / 1000) * 10))} pts</p>
                  <p>📢 Campagnes actives : {activeCampaigns.length}</p>
                  <p>📈 Boost demande campagnes : +{Math.round(campaignBonuses.demand * 100)}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Campagnes actives */}
          {activeCampaigns.length > 0 && (
            <div className="bg-green-900/30 border border-green-700 rounded-xl p-4 mb-6">
              <h3 className="text-xl font-bold mb-3 text-green-400">🎯 Campagnes Actives</h3>
              <div className="space-y-2">
                {activeCampaigns.map((c, i) => (
                  <div key={i} className="bg-slate-800/50 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-bold">{c.icon} {c.name}</p>
                      <p className="text-sm text-slate-400">Demande +{Math.round(c.demandBoost * 100)}% | Prestige +{Math.round((c.prestigeBoost || 0) * 100)}%</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-400">{c.daysLeft}j restants</p>
                      <div className="w-24 bg-slate-700 rounded-full h-2 mt-1">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(c.daysLeft / c.duration) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Campagnes disponibles */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold mb-4">🎯 Lancer une Campagne</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MARKETING_CAMPAIGNS.map(camp => {
                const isActive = activeCampaigns.some(c => c.id === camp.id);
                const canAfford = money >= camp.cost;
                const levelOk = playerLevel >= camp.minLevel;
                const available = !isActive && canAfford && levelOk;
                
                return (
                  <div key={camp.id} className={`bg-slate-700/50 border rounded-lg p-4 ${isActive ? 'border-green-500 bg-green-900/20' : available ? 'border-slate-600' : 'border-slate-600 opacity-50'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg">{camp.icon} {camp.name}</h4>
                      {isActive && <span className="text-green-400 font-bold text-sm">✓ ACTIVE</span>}
                    </div>
                    <p className="text-sm text-slate-400 mb-2">{camp.description}</p>
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
                      <span>Durée: {camp.duration}j</span>
                      <span>+{camp.fanBoost} fans</span>
                      {!levelOk && <span className="text-red-400">Niveau {camp.minLevel} requis</span>}
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-green-400 font-bold">{fmt(camp.cost)}€</p>
                      <button
                        onClick={() => launchCampaign(camp.id)}
                        disabled={!available}
                        className={`px-4 py-2 rounded-lg font-bold text-sm ${available ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-600 cursor-not-allowed'}`}
                      >
                        {isActive ? 'En cours' : !levelOk ? '🔒 Verrouillé' : !canAfford ? 'Trop cher' : 'Lancer'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-amber-900/30 border border-amber-700 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">📊 Statistiques Marketing</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-400">{brandReputation}</p>
                <p className="text-sm text-slate-400">Réputation</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">{activeCampaigns.length}</p>
                <p className="text-sm text-slate-400">Campagnes actives</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-400">{fmt(totalMarketingSpent)}€</p>
                <p className="text-sm text-slate-400">Total investi</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-pink-400">{totalCampaigns}</p>
                <p className="text-sm text-slate-400">Campagnes lancées</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── ANCIENS PROJETS ──────────────────────────────────────────── */}
      {screen === "anciens_projets" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">📜 Anciens Projets</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          {history.length === 0 ? (
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 text-center text-slate-400">
              Aucun projet terminé pour le moment
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((h, i) => {
                const cas = CASES.find(c => c.id === h.caseId);
                const dialColor = DIAL_COLORS.find(d => d.id === h.dialColorId);
                const bra = BRACELETS.find(b => b.id === h.braceletId);
                const yearsOld = h.date ? Math.floor((currentDate.getTime() - new Date(h.date).getTime()) / (365 * 24 * 60 * 60 * 1000)) : 0;
                const isIconic = yearsOld >= 15;
                
                return (
                  <div key={i} className={`bg-slate-800/80 border rounded-xl p-4 hover:border-amber-500 transition-all ${isIconic ? 'border-amber-500/50' : 'border-slate-700'}`}>
                    {isIconic && (
                      <div className="bg-amber-900/40 border border-amber-600 rounded-lg px-3 py-1 mb-3 text-center">
                        <span className="text-amber-400 font-bold text-sm">🏆 ICONIQUE ({yearsOld} ans) — Prestige bonus +{Math.round((0.5 + (yearsOld - 15) * 0.05) * 100)}%</span>
                      </div>
                    )}
                    <div className="flex gap-4">
                      {/* Miniature de la montre */}
                      <div className="flex-shrink-0">
                        <WatchPreview 
                          caseColor={cas?.color || "#94a3b8"}
                          dialColor={dialColor?.id || "noir"}
                          handsType={h.handsId || "baton"}
                          braceletColor={bra?.id || "cuir"}
                          animated={false}
                          className="scale-[0.45] origin-top-left -mb-20 -mr-10"
                        />
                      </div>
                      
                      {/* Informations */}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{h.name}</h3>
                        <p className="text-sm text-slate-400 mb-2">{formatDate(h.date)}</p>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                          <div>
                            <p className="text-slate-400">CA Total</p>
                            <p className="font-bold text-green-400">{fmt(h.totalRevenue)}€</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Bénéfice</p>
                            <p className="font-bold text-amber-400">{fmt(h.profit)}€</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Vendues</p>
                            <p className="font-bold">{h.unitsSold}/{h.volume}</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Prix</p>
                            <p className="font-bold">{h.price}€</p>
                          </div>
                        </div>

                        <div className="flex gap-2 text-xs mb-3">
                          <span className="bg-blue-900/50 border border-blue-700 px-2 py-1 rounded">
                            Qualité: {h.quality}
                          </span>
                          <span className="bg-purple-900/50 border border-purple-700 px-2 py-1 rounded">
                            Prestige: {h.prestige}
                          </span>
                        </div>

                        <button 
                          className={`w-full py-2 rounded-lg font-bold text-sm ${isIconic ? 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 animate-pulse-glow' : 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700'}`}
                          onClick={() => relaunchOldProject(h)}
                        >
                          {isIconic ? '🏆 Relancer Heritage Edition' : '🔄 Relancer ce Modèle'}
                        </button>
                        <p className="text-xs text-slate-500 mt-1 text-center">
                          {yearsOld > 0 ? `${yearsOld} ans · ` : ''}Coût: ~{fmt(Math.round((h.totalCost || h.unitCost * h.volume || 1000) * 0.6))}€
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─── SAV & RÉPARATIONS ─────────────────────────────────────────── */}
      {screen === "sav" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">🔧 SAV & Réparations</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          {/* Statistiques SAV */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-900/30 border border-blue-700 rounded-xl p-6 text-center">
              <p className="text-3xl font-bold text-blue-400">{savStats.totalRepairs}</p>
              <p className="text-sm text-slate-400">Réparations totales</p>
            </div>
            <div className="bg-green-900/30 border border-green-700 rounded-xl p-6 text-center">
              <p className="text-3xl font-bold text-green-400">{fmt(savStats.totalRevenue)}€</p>
              <p className="text-sm text-slate-400">Revenus SAV</p>
            </div>
            <div className="bg-purple-900/30 border border-purple-700 rounded-xl p-6 text-center">
              <p className="text-3xl font-bold text-purple-400">{savStats.satisfaction}/100</p>
              <p className="text-sm text-slate-400">Satisfaction client</p>
            </div>
          </div>

          {/* File d'attente */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">📋 File d'attente ({repairQueue.length})</h3>
            {repairQueue.length === 0 ? (
              <p className="text-slate-400 text-center py-8">Aucune demande de réparation</p>
            ) : (
              <div className="space-y-3">
                {repairQueue.map((repair, idx) => {
                  const repairCost = repair.complexity * 5;
                  const repairPrice = Math.round(repairCost * 2.5);
                  const estimatedProfit = repairPrice - repairCost;
                  
                  return (
                    <div key={repair.id} className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold text-lg">{repair.productName}</p>
                          <p className="text-sm text-slate-400">Complexité: {repair.complexity}</p>
                          <p className="text-xs text-slate-500">Demandé le {formatDate(repair.createdAt)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-400">Temps restant</p>
                          <p className="text-2xl font-bold text-orange-400">{repair.daysLeft}j</p>
                          <p className="text-sm text-green-400">Profit estimé: +{fmt(estimatedProfit)}€</p>
                        </div>
                      </div>
                      <div className="mt-2 w-full bg-slate-600 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full"
                          style={{ width: `${((repair.daysLeft / (Math.floor(repair.complexity / 3) + 2)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── TRADING MATIÈRES PREMIÈRES ────────────────────────────────── */}
      {screen === "trading" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">💎 Trading de Matières Premières</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          {/* Événements de marché */}
          {marketEvents.length > 0 && (
            <div className="bg-amber-900/30 border border-amber-700 rounded-xl p-4 mb-6">
              <h3 className="font-bold text-amber-400 mb-2">📰 Actualités du marché</h3>
              {marketEvents.map(event => (
                <div key={event.id} className="text-sm text-slate-300 mb-1">
                  • {event.message} (Semaine {event.week})
                </div>
              ))}
            </div>
          )}

          {/* Marché des matières premières */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(materials).map(([key, material]) => {
              const materialNames: Record<string, string> = {
                steel: "Acier 316L",
                gold: "Or 18K",
                titanium: "Titane Grade 5",
                ceramics: "Céramique",
                leather: "Cuir",
              };
              
              const materialIcons: Record<string, string> = {
                steel: "⚙️",
                gold: "✨",
                titanium: "🔩",
                ceramics: "🏺",
                leather: "🟤",
              };
              
              return (
                <div key={key} className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
                  <div className="text-center mb-4">
                    <div className="text-5xl mb-2">{materialIcons[key]}</div>
                    <h3 className="text-xl font-bold">{materialNames[key]}</h3>
                    <p className="text-3xl font-bold text-green-400 my-2">{material.price}€/unité</p>
                    <p className="text-sm text-slate-400">Stock: {material.owned} unités</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-slate-400 block mb-1">Quantité</label>
                      <input
                        type="number"
                        min="1"
                        defaultValue={10}
                        id={`qty_${key}`}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
                      />
                    </div>
                    
                    <button
                      onClick={() => {
                        const qty = parseInt((document.getElementById(`qty_${key}`) as HTMLInputElement)?.value) || 10;
                        buyMaterial(key as keyof typeof materials, qty);
                      }}
                      className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg font-bold"
                    >
                      Acheter
                    </button>
                    
                    <button
                      onClick={() => {
                        const qty = parseInt((document.getElementById(`qty_${key}`) as HTMLInputElement)?.value) || 10;
                        sellMaterial(key as keyof typeof materials, qty);
                      }}
                      className="w-full py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold"
                      disabled={material.owned === 0}
                    >
                      Vendre
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 bg-blue-900/30 border border-blue-700 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-3 text-blue-400">ℹ️ Informations</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• Les prix fluctuent chaque semaine en fonction du marché</li>
              <li>• Les événements mondiaux influencent les cours</li>
              <li>• Stockez des matériaux pour profiter de hausses futures</li>
              <li>• Les matériaux peuvent être utilisés dans la production (à venir)</li>
            </ul>
          </div>
        </div>
      )}

      {/* ─── MISSIONS ──────────────────────────────────────────────────── */}
      {screen === "missions" && (
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">🏆 Missions & Défis</h2>
            <button
              onClick={() => setScreen("bureau")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
            >
              ← Retour Bureau
            </button>
          </div>

          <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border border-amber-700 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-amber-400">Progression</h3>
                <p className="text-slate-300">{completedMissions.length} / {MISSIONS.length} missions complétées</p>
              </div>
              <div className="w-48 bg-slate-700 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-4 rounded-full transition-all"
                  style={{ width: `${(completedMissions.length / MISSIONS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MISSIONS.map(mission => {
              const isCompleted = completedMissions.includes(mission.id);
              return (
                <div key={mission.id} className={`bg-slate-800/80 border-2 rounded-xl p-4 transition-all ${isCompleted ? 'border-green-500 bg-green-900/10' : 'border-slate-700'}`}>
                  <div className="flex items-start gap-3">
                    <div className="text-4xl">{isCompleted ? '✅' : mission.icon}</div>
                    <div className="flex-1">
                      <h4 className={`font-bold text-lg ${isCompleted ? 'text-green-400' : 'text-white'}`}>
                        {mission.name}
                      </h4>
                      <p className="text-sm text-slate-400 mb-2">{mission.desc}</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        {mission.reward.money && (
                          <span className="bg-green-900/50 border border-green-700 px-2 py-1 rounded">
                            +{fmt(mission.reward.money)}€
                          </span>
                        )}
                        {mission.reward.xp && (
                          <span className="bg-blue-900/50 border border-blue-700 px-2 py-1 rounded">
                            +{mission.reward.xp} XP
                          </span>
                        )}
                        {(mission.reward as any).fans && (
                          <span className="bg-pink-900/50 border border-pink-700 px-2 py-1 rounded">
                            +{(mission.reward as any).fans} fans
                          </span>
                        )}
                        {(mission.reward as any).devPoints && (
                          <span className="bg-purple-900/50 border border-purple-700 px-2 py-1 rounded">
                            +{(mission.reward as any).devPoints} PD
                          </span>
                        )}
                      </div>
                    </div>
                    {isCompleted && (
                      <span className="text-green-400 font-bold text-sm whitespace-nowrap">✓ Complété</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── MISSION NOTIFICATION (TOP CENTER) ────────────────────────── */}
      {missionNotif && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-xl shadow-2xl border-2 border-amber-400 animate-bounce">
          <p className="font-bold text-lg text-center">{missionNotif}</p>
        </div>
      )}

      {/* ─── HISTORICAL EVENT BANNER ──────────────────────────────────── */}
      {activeHistoricalEvent && screen === "bureau" && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-30 bg-blue-900/90 border border-blue-500 text-white px-6 py-2 rounded-lg shadow-lg backdrop-blur-sm max-w-md text-center"
          style={{ transform: 'translateX(-50%)' }}
        >
          <p className="font-bold text-sm">{activeHistoricalEvent.icon} {activeHistoricalEvent.name} ({activeHistoricalEvent.year})</p>
          <p className="text-xs text-blue-200">{activeHistoricalEvent.desc}</p>
        </div>
      )}

      {/* ─── NOTIFICATIONS DE PERTE (BAS GAUCHE) ──────────────────────── */}
      <div className="fixed bottom-4 left-4 z-40 space-y-2 max-w-sm">
        {lossNotifications.map(notif => (
          <div
            key={notif.id}
            className="bg-red-900/90 border-2 border-red-600 rounded-lg p-3 shadow-2xl backdrop-blur-sm animate-slide-in"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">💸</span>
              <div className="flex-1">
                <p className="font-bold text-red-200">-{fmt(notif.amount)}€</p>
                <p className="text-sm text-red-300">{notif.reason}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ─── POPUP RÉSULTATS DE VENTE ──────────────────────────────────── */}
      {saleResults.length > 0 && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border-2 border-amber-500 rounded-2xl p-6 max-w-2xl w-full shadow-2xl">
            <h2 className="text-3xl font-bold text-center mb-6 text-amber-400">
              🎉 Résultat de Vente
            </h2>
            
            {saleResults[0] && (() => {
              const result = saleResults[0];
              const profit = result.totalRevenue - result.totalCost;
              const soldPct = Math.round((result.unitsSold / result.volume) * 100);
              
              // ═══ PRODUCT LABEL SYSTEM ═══
              let productLabel = "", labelColor = "", labelBg = "", labelIcon = "";
              if (soldPct >= 100 && profit > result.totalCost * 2) {
                productLabel = "BEST-SELLER LÉGENDAIRE"; labelColor = "text-amber-300"; labelBg = "bg-gradient-to-r from-amber-600 to-yellow-500"; labelIcon = "🏆";
              } else if (soldPct >= 100) {
                productLabel = "SOLD OUT — SUCCÈS"; labelColor = "text-green-300"; labelBg = "bg-green-600"; labelIcon = "🔥";
              } else if (soldPct >= 85 && profit > 0) {
                productLabel = "BEST-SELLER"; labelColor = "text-green-300"; labelBg = "bg-green-700"; labelIcon = "⭐";
              } else if (soldPct >= 60 && profit > 0) {
                productLabel = "BONNE PERFORMANCE"; labelColor = "text-blue-300"; labelBg = "bg-blue-700"; labelIcon = "📈";
              } else if (soldPct >= 40) {
                productLabel = "VENTES MOYENNES"; labelColor = "text-yellow-300"; labelBg = "bg-yellow-700"; labelIcon = "📊";
              } else if (soldPct >= 20) {
                productLabel = "SOUS-PERFORMANCE"; labelColor = "text-orange-300"; labelBg = "bg-orange-700"; labelIcon = "📉";
              } else {
                productLabel = "FLOP COMMERCIAL"; labelColor = "text-red-300"; labelBg = "bg-red-700"; labelIcon = "💀";
              }

              // Special labels
              if (result.prestige > 80 && soldPct >= 50) productLabel = "ICÔNE DE PRESTIGE";
              if (profit > 50000) productLabel = "CASH MACHINE";
              if (result.volume <= 10 && soldPct >= 100) { productLabel = "ÉDITION CULTE"; labelIcon = "💎"; labelBg = "bg-purple-600"; }
              
              // Compare with previous product
              const prevProduct = history.length > 0 ? history[0] : null;
              const profitDiff = prevProduct ? profit - (prevProduct.profit || 0) : null;
              
              return (
                <div>
                  {/* Product label badge */}
                  <div className="text-center mb-4">
                    <div className={`inline-block ${labelBg} ${labelColor} px-6 py-2 rounded-full font-bold text-lg shadow-lg`}>
                      {labelIcon} {productLabel}
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{result.name}</h3>
                    <p className="text-slate-400">Période de vente terminée</p>
                  </div>

                  <div className="bg-slate-900/50 rounded-xl p-4 mb-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-slate-400 mb-1">Unités Vendues</p>
                        <p className="text-3xl font-bold text-green-400">
                          {result.unitsSold}/{result.volume}
                        </p>
                        <p className="text-sm text-slate-400">{soldPct}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-slate-400 mb-1">Revenus Générés</p>
                        <p className="text-3xl font-bold text-blue-400">
                          {fmt(result.totalRevenue)}€
                        </p>
                        <p className="text-xs text-green-400">💰 Déjà collecté</p>
                      </div>
                    </div>

                    <div className="border-t border-slate-700 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-400">Coûts de production</span>
                        <span className="text-red-400">-{fmt(result.totalCost)}€</span>
                      </div>
                      <div className="flex justify-between items-center text-xl font-bold">
                        <span className={profit > 0 ? "text-green-400" : "text-red-400"}>
                          Bénéfice Net Total
                        </span>
                        <span className={profit > 0 ? "text-green-400" : "text-red-400"}>
                          {profit > 0 ? "+" : ""}{fmt(profit)}€
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 text-center">
                        Les revenus ont été collectés au fil des ventes
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3 mb-6">
                    <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-3 text-center">
                      <p className="text-blue-400 text-sm mb-1">Expérience</p>
                      <p className="text-xl font-bold">+{result.xpGain || 0} XP</p>
                    </div>
                    <div className="bg-purple-900/30 border border-purple-700 rounded-lg p-3 text-center">
                      <p className="text-purple-400 text-sm mb-1">Pts Dévelop.</p>
                      <p className="text-xl font-bold">+{result.dpGain || 0} PD</p>
                    </div>
                    <div className="bg-pink-900/30 border border-pink-700 rounded-lg p-3 text-center">
                      <p className="text-pink-400 text-sm mb-1">⭐ Fans</p>
                      <p className={`text-xl font-bold ${(result.fansChange || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {(result.fansChange || 0) >= 0 ? '+' : ''}{result.fansChange || 0}
                      </p>
                    </div>
                    <div className="bg-amber-900/30 border border-amber-700 rounded-lg p-3 text-center">
                      <p className="text-amber-400 text-sm mb-1">Réputation</p>
                      <p className="text-xl font-bold">
                        {soldPct > 80 ? "+5" : soldPct > 50 ? "+2" : "-3"}
                      </p>
                    </div>
                  </div>

                  {soldPct >= 100 && (
                    <div className="bg-green-900/30 border border-green-700 rounded-lg p-3 mb-6 text-center">
                      <p className="text-green-400 font-bold text-lg">
                        🎉 SOLD OUT ! Toutes les unités ont été vendues !
                      </p>
                    </div>
                  )}

                  {soldPct < 50 && (
                    <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-3 mb-4 text-center">
                      <p className="text-orange-400 font-bold">
                        ⚠️ Ventes décevantes - {result.volume - result.unitsSold} unités invendues
                      </p>
                    </div>
                  )}

                  {/* Comparison with previous */}
                  {profitDiff !== null && (
                    <div className="bg-slate-700/50 rounded-lg p-3 mb-4 text-sm">
                      <p className="text-slate-400 text-xs mb-1">📊 Comparé au produit précédent :</p>
                      <p className={`font-bold ${profitDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        Bénéfice : {profitDiff >= 0 ? '▲' : '▼'} {profitDiff >= 0 ? '+' : ''}{fmt(profitDiff)}€
                      </p>
                    </div>
                  )}
                  
                  {/* Tips based on results */}
                  <div className="bg-slate-700/30 rounded-lg p-3 mb-6 text-xs text-slate-400">
                    <p className="font-bold text-slate-300 mb-1">💡 Conseil de Marcel :</p>
                    {soldPct >= 95 ? (
                      <p>Excellent ! La demande dépasse l'offre. Vous pourriez augmenter le volume ou le prix la prochaine fois.</p>
                    ) : soldPct >= 70 ? (
                      <p>Bien joué ! Le rapport qualité/prix était bon. Continuez d'innover pour garder vos fans.</p>
                    ) : soldPct >= 40 ? (
                      <p>Résultat correct. Essayez un meilleur rapport qualité/prix ou lancez une campagne marketing avant le prochain lancement.</p>
                    ) : profit < 0 ? (
                      <p>Aïe, vous avez perdu de l'argent. Baissez le prix ou améliorez la qualité. Vérifiez aussi que vous ne répétez pas trop le même type de produit.</p>
                    ) : (
                      <p>Les ventes sont faibles. Le prix est peut-être trop élevé pour cette qualité. Diversifiez aussi vos créations !</p>
                    )}
                  </div>

                  <button
                    onClick={() => setSaleResults(prev => prev.slice(1))}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 rounded-lg font-bold text-lg transition-all"
                  >
                    Continuer
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ─── CHOICE EVENT POPUP ─────────────────────────────────────── */}
      {choiceEvent && (
        <div className="fixed inset-0 z-[92] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" />
          <div className="relative z-10 max-w-lg w-full">
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-cyan-500/50 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-r from-cyan-700/60 to-blue-700/60 px-6 py-3 text-center">
                <p className="text-cyan-100 text-sm font-bold tracking-wider uppercase">🎭 Événement Narratif</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-4">
                  <div className="text-6xl mb-3">{choiceEvent.icon}</div>
                  <h2 className="text-2xl font-bold text-white mb-2">{choiceEvent.title}</h2>
                  <p className="text-slate-300 leading-relaxed">{choiceEvent.desc}</p>
                </div>
                <div className="space-y-3 mt-6">
                  {choiceEvent.choices.map((choice: any, i: number) => (
                    <button
                      key={i}
                      onClick={() => {
                        choice.action();
                        setChoiceEvent(null);
                        setIsPaused(false);
                      }}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-left transition-all border-2 ${
                        i === 0 ? 'bg-cyan-900/30 border-cyan-600 hover:bg-cyan-800/40 text-cyan-200' :
                        i === 1 ? 'bg-slate-700/50 border-slate-600 hover:bg-slate-600/50 text-slate-200' :
                        'bg-slate-800/50 border-slate-700 hover:bg-slate-700/50 text-slate-300'
                      }`}
                    >
                      <span className="text-sm">{i === 0 ? '➤ ' : i === 1 ? '◆ ' : '○ '}{choice.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── LEVEL UP POPUP ───────────────────────────────────────────── */}
      {showLevelUp && (
        <LevelUpPopup 
          level={playerLevel}
          title={title}
          onDismiss={() => {
            setShowLevelUp(false);
            setIsPaused(false);
          }}
        />
      )}

      {/* ─── EVENT POPUP ─────────────────────────────────────────────── */}
      {eventPopup && (
        <EventPopup 
          event={eventPopup}
          onDismiss={() => {
            setEventPopup(null);
            setIsPaused(false);
          }}
        />
      )}

      {/* ─── TUTORIAL OVERLAY ─────────────────────────────────────────── */}
      {showTutorial && gameStarted && (
        <TutorialGuide 
          onComplete={() => setShowTutorial(false)}
          companyName={companyName}
        />
      )}

      {/* ─── GUIDE TIP ────────────────────────────────────────────────── */}
      {guideTip && !showTutorial && (
        <GuideTip 
          message={guideTip}
          emoji={guideTipEmoji}
          onDismiss={() => setGuideTip(null)}
        />
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Rotate3d,
  Lock,
  CheckCircle2,
  Award,
  Layers,
  Box,
} from "lucide-react";

// --- 8 COLLECTOR EDITIONS DATA ---
const EDITIONS = [
  {
    id: "#001",
    name: "Eevee",
    subtitle: "Flagship Botanical Edition",
    type: "Normal Type",
    status: "UNLOCKED",
    hp: 70,
    stats: { atk: 55, def: 50, spd: 55, spAtk: 45 },
    move: "Adaptable Radiance",
    dmg: "50+ DMG",
    lore: "Draws strength from nature to surge in power. Hand-sculpted flagship miniature.",
    bg: "from-[#2A4B42] to-[#1D352E]",
    accent: "#C8A96E",
    image: "/card-front.jpg",
  },
  {
    id: "#002",
    name: "Leafeon",
    subtitle: "Verdant Canopy Edition",
    type: "Grass Type",
    status: "LOCKED",
    hp: 110,
    stats: { atk: 110, def: 130, spd: 95, spAtk: 60 },
    move: "Solar Leaf Blade",
    dmg: "90 DMG",
    lore: "Cellular structure mirrors eucalyptus foliage, purifying the air around its pedestal.",
    bg: "from-[#2D5A3F] to-[#193825]",
    accent: "#A7E8BD",
  },
  {
    id: "#003",
    name: "Vaporeon",
    subtitle: "Tidal Mist Edition",
    type: "Water Type",
    status: "LOCKED",
    hp: 130,
    stats: { atk: 65, def: 60, spd: 65, spAtk: 110 },
    move: "Hydro Veil",
    dmg: "85 DMG",
    lore: "Sculpted with translucent resin fin accents that catch ambient light like water.",
    bg: "from-[#1F4E5F] to-[#12303B]",
    accent: "#89D6FB",
  },
  {
    id: "#004",
    name: "Flareon",
    subtitle: "Ember Hearth Edition",
    type: "Fire Type",
    status: "LOCKED",
    hp: 100,
    stats: { atk: 130, def: 60, spd: 65, spAtk: 95 },
    move: "Wildfire Mane",
    dmg: "110 DMG",
    lore: "Matte terracotta and warm cream fur contours inspired by autumn woodland embers.",
    bg: "from-[#6E2C1E] to-[#42180F]",
    accent: "#FFB07C",
  },
  {
    id: "#005",
    name: "Jolteon",
    subtitle: "Meadow Spark Edition",
    type: "Electric Type",
    status: "LOCKED",
    hp: 95,
    stats: { atk: 65, def: 60, spd: 130, spAtk: 110 },
    move: "Volt Surge",
    dmg: "95 DMG",
    lore: "Sharp geometric mane spikes finished in brushed antique gold metallic coat.",
    bg: "from-[#5C4B18] to-[#362B0B]",
    accent: "#FDE047",
  },
  {
    id: "#006",
    name: "Espeon",
    subtitle: "Dawn Aura Edition",
    type: "Psychic Type",
    status: "LOCKED",
    hp: 105,
    stats: { atk: 65, def: 60, spd: 110, spAtk: 130 },
    move: "Morning Psybeam",
    dmg: "100 DMG",
    lore: "Velvet lavender matte sculpt with a ruby-glazed forehead gem.",
    bg: "from-[#4A2E5B] to-[#2B1836]",
    accent: "#E0B0FF",
  },
  {
    id: "#007",
    name: "Umbreon",
    subtitle: "Obsidian Moon Edition",
    type: "Dark Type",
    status: "LOCKED",
    hp: 120,
    stats: { atk: 65, def: 110, spd: 65, spAtk: 60 },
    move: "Lunar Ring",
    dmg: "80 DMG",
    lore: "Deep charcoal matte finish with subtle glow-in-the-dark golden rings.",
    bg: "from-[#1E242B] to-[#0F1317]",
    accent: "#FACC15",
  },
  {
    id: "#008",
    name: "Glaceon",
    subtitle: "Frost Crystal Edition",
    type: "Ice Type",
    status: "LOCKED",
    hp: 105,
    stats: { atk: 60, def: 110, spd: 65, spAtk: 130 },
    move: "Diamond Blizzard",
    dmg: "105 DMG",
    lore: "Frosted glacier-blue finish engineered with sharp crystalline ear facets.",
    bg: "from-[#214B63] to-[#132E3E]",
    accent: "#BAE6FD",
  },
];

// --- MOTION-PRIMITIVES STYLE TEXT SCRAMBLE ---
function TextScramble({ text }) {
  const [display, setDisplay] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 2;
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}

// --- STICKY STACKING CARD (CRAZY SCROLL EFFECT) ---
function StickyEditionCard({ item, index, total, progress }) {
  const targetScale = 1 - (total - index) * 0.035;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky flex items-center justify-center px-3"
      style={{ top: `calc(76px + ${index * 16}px)` }}
    >
      <motion.div
        style={{ scale }}
        className={`w-full max-w-3xl rounded-3xl p-6 sm:p-8 text-[#F5E6D3] bg-gradient-to-br ${item.bg} border border-white/15 shadow-2xl origin-top`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold tracking-wider text-[#1F352E]"
              style={{ backgroundColor: item.accent }}
            >
              {item.id} • {item.type}
            </span>
            <span className="text-xs uppercase tracking-widest opacity-75">
              {item.subtitle}
            </span>
          </div>
          {item.status === "UNLOCKED" ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A96E] bg-white/10 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 bg-black/25 px-3 py-1 rounded-full">
              <Lock className="w-3.5 h-3.5" /> Scan Box {item.id}
            </span>
          )}
        </div>

        <div className="grid sm:grid-cols-5 gap-6 items-center">
          {/* Left Visual */}
          <div className="sm:col-span-2 flex flex-col items-center justify-center">
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-40 sm:w-44 rounded-2xl shadow-xl border border-white/20"
              />
            ) : (
              <div className="w-40 sm:w-44 aspect-[2.5/3.5] rounded-2xl bg-black/30 border border-white/10 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
                <div
                  className="w-20 h-20 rounded-full blur-2xl opacity-35 absolute"
                  style={{ backgroundColor: item.accent }}
                />
                <Lock className="w-8 h-8 opacity-50 mb-2 relative z-10" />
                <p className="font-display text-sm font-bold tracking-wider relative z-10">
                  {item.name}
                </p>
                <p className="text-[11px] opacity-60 mt-1 relative z-10">
                  Vault Sealed
                </p>
              </div>
            )}
          </div>

          {/* Right Stats */}
          <div className="sm:col-span-3 space-y-4">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-3xl sm:text-4xl font-bold">
                {item.name}
              </h3>
              <span className="text-sm font-bold" style={{ color: item.accent }}>
                HP {item.hp}
              </span>
            </div>
            <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
              {item.lore}
            </p>

            {/* Stat Bars */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-1">
              {Object.entries(item.stats).map(([key, val]) => (
                <div key={key}>
                  <div className="flex justify-between text-[11px] uppercase tracking-wider mb-1 opacity-85">
                    <span>{key}</span>
                    <span>{val}</span>
                  </div>
                  <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min((val / 135) * 100, 100)}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs">
              <span className="opacity-75">Signature Move</span>
              <span className="font-semibold" style={{ color: item.accent }}>
                {item.move} • {item.dmg}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  const viewerRef = useRef(null);
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [collectorName, setCollectorName] = useState("");
  const [activeFinish, setActiveFinish] = useState("Warm Clay");

  const applyFinish = (name, rgba, roughness, metallic) => {
    setActiveFinish(name);
    const viewer = viewerRef.current;
    if (!viewer?.model?.materials?.length) return;
    viewer.model.materials.forEach((mat) => {
      mat.pbrMetallicRoughness.setBaseColorFactor(rgba);
      mat.pbrMetallicRoughness.setRoughnessFactor(roughness);
      mat.pbrMetallicRoughness.setMetallicFactor(metallic);
    });
  };

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const onLoad = () =>
      applyFinish("Warm Clay", [0.92, 0.85, 0.76, 1], 0.75, 0.05);
    viewer.addEventListener("load", onLoad);
    return () => viewer.removeEventListener("load", onLoad);
  }, []);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x, y });
  };

  return (
    <div className="min-h-screen bg-[#FBF6EF] text-[#1F352E]">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FBF6EF]/85 border-b border-[#3D6B5E]/15">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-display text-base sm:text-lg font-bold tracking-wider text-[#2A4B42]">
              WILDSCULPT STUDIO
            </h1>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#3D6B5E]">
              Preserving Nature with Miniature
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3D6B5E] text-[#F5E6D3]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96E]" /> #001 Verified
          </span>
        </div>
      </header>

      {/* 1. HERO + 3D SCULPT VIEWER */}
      <section className="max-w-5xl mx-auto px-4 pt-10 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D6B5E]/10 text-[#3D6B5E] text-xs font-semibold tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> COLLECTABLE EDITION • SERIES 01
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#2A4B42] leading-tight">
            <TextScramble text="EEVEE DIGITAL VAULT" />
          </h2>
          <p className="text-sm sm:text-base text-[#3D6B5E] leading-relaxed">
            You've unlocked the interactive companion for your{" "}
            <strong>WildSculpt Eevee Miniature</strong>. Inspect the 3D sculpt,
            test studio finishes, flip your collector's card, and explore all 8
            Eeveelution vault editions.
          </p>

          {/* Finish Switcher */}
          <div className="pt-1">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#3D6B5E] mb-2.5">
              Studio Sculpt Finish — {activeFinish}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() =>
                  applyFinish("Warm Clay", [0.92, 0.85, 0.76, 1], 0.75, 0.05)
                }
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition border ${
                  activeFinish === "Warm Clay"
                    ? "bg-[#F5E6D3] border-[#2A4B42] ring-2 ring-[#3D6B5E]/30"
                    : "bg-[#F5E6D3]/60 border-[#3D6B5E]/20"
                }`}
              >
                Warm Clay
              </button>
              <button
                onClick={() =>
                  applyFinish("Eucalyptus Matte", [0.24, 0.42, 0.37, 1], 0.6, 0.1)
                }
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  activeFinish === "Eucalyptus Matte"
                    ? "bg-[#2A4B42] text-[#F5E6D3] ring-2 ring-[#C8A96E]"
                    : "bg-[#3D6B5E] text-[#F5E6D3]/90"
                }`}
              >
                Eucalyptus Matte
              </button>
              <button
                onClick={() =>
                  applyFinish("Collector's Gold", [0.83, 0.68, 0.35, 1], 0.3, 0.85)
                }
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  activeFinish === "Collector's Gold"
                    ? "bg-[#C8A96E] text-[#1F352E] ring-2 ring-[#2A4B42]"
                    : "bg-[#C8A96E]/80 text-[#1F352E]"
                }`}
              >
                Collector's Gold
              </button>
            </div>
          </div>
        </motion.div>

        {/* 3D Model Viewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <model-viewer
            ref={viewerRef}
            src="/eevee-small.glb"
            alt="Eevee 3D Miniature"
            auto-rotate
            camera-controls
            touch-action="pan-y"
            shadow-intensity="1"
            exposure="1"
            ar
            ar-modes="webxr scene-viewer quick-look"
          >
            <button
              slot="ar-button"
              className="absolute bottom-3 right-3 px-3.5 py-2 rounded-xl bg-[#2A4B42] text-[#F5E6D3] text-xs font-semibold shadow-lg"
            >
              View in AR
            </button>
          </model-viewer>
          <p className="flex items-center justify-center gap-1.5 text-xs text-[#3D6B5E]/80 mt-2.5">
            <Rotate3d className="w-3.5 h-3.5" /> Drag to rotate 360° • Pinch to zoom
          </p>
        </motion.div>
      </section>

      {/* 2. ACETERNITY-STYLE 3D TILT + FLIP COLLECTABLE CARD */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-[#2A4B42] text-[#F5E6D3] rounded-3xl p-6 sm:p-10 shadow-2xl grid md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center">
            <div
              className="w-64 sm:w-72 aspect-[2.5/3.5] cursor-pointer"
              style={{ perspective: "1200px" }}
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              onClick={() => setFlipped(!flipped)}
            >
              <motion.div
                animate={{
                  rotateY: flipped ? 180 + tilt.x : tilt.x,
                  rotateX: tilt.y,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-full h-full"
              >
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-[#C8A96E]/40"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src="/card-front.jpg"
                    alt="Eevee Card Front"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-[#C8A96E]/40"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <img
                    src="/card-back.jpg"
                    alt="WildSculpt Card Back"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
            <p className="text-xs text-[#F5E6D3]/75 mt-4">
              Move cursor to tilt • Tap card to flip
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#C8A96E] font-semibold">
              Physical Box Insert
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold">
              Botanical Holo Card
            </h3>
            <p className="text-sm text-[#F5E6D3]/85 leading-relaxed">
              Every WildSculpt Collectable Edition box includes a 300 GSM
              botanical foil collector card. Tap the card to inspect the
              WildSculpt Studio emblem on the reverse.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10">
                <p className="text-xs text-[#C8A96E] font-semibold">Quick Dash</p>
                <p className="text-xl font-bold mt-0.5">20 DMG</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10">
                <p className="text-xs text-[#C8A96E] font-semibold">
                  Adaptable Radiance
                </p>
                <p className="text-xl font-bold mt-0.5">50+ DMG</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CRAZY STICKY 3D SCROLL STACK (8 EDITIONS) */}
      <section className="pt-14 pb-20">
        <div className="max-w-5xl mx-auto px-4 text-center mb-10 space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#3D6B5E] font-semibold">
            Scroll to Explore All 8 Editions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2A4B42]">
            The Eeveelution Vault
          </h2>
        </div>

        <div ref={stackRef} className="space-y-8 pb-16">
          {EDITIONS.map((item, i) => (
            <StickyEditionCard
              key={item.id}
              item={item}
              index={i}
              total={EDITIONS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </section>

      {/* 4. DIGITAL OWNER'S CERTIFICATE + PACKAGING SPECS */}
      <section className="max-w-5xl mx-auto px-4 pb-16 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#3D6B5E]/15 shadow-lg grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D6B5E] uppercase tracking-wider">
              <Award className="w-4 h-4 text-[#C8A96E]" /> Digital Ownership
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2A4B42]">
              Claim Your Collector Badge
            </h3>
            <p className="text-xs sm:text-sm text-[#3D6B5E]">
              Enter your name to personalize your verified WildSculpt Eevee #001
              digital certificate.
            </p>
            <input
              type="text"
              placeholder="Enter your name..."
              value={collectorName}
              onChange={(e) => setCollectorName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#3D6B5E]/25 bg-[#FBF6EF] text-sm focus:outline-none focus:border-[#3D6B5E]"
            />
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#2A4B42] to-[#1B332C] text-[#F5E6D3] border-2 border-[#C8A96E]/60 space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-[#C8A96E]">
              <span>WildSculpt Studio</span>
              <span>Batch 20231105-01</span>
            </div>
            <p className="text-xs opacity-75">Certified Owner of Eevee #001</p>
            <p className="font-display text-2xl font-bold truncate">
              {collectorName.trim() || "Collector Name"}
            </p>
            <div className="pt-2 border-t border-white/15 flex justify-between text-[11px] opacity-80">
              <span>LIC. NO: ABC-12345-6</span>
              <span>300 GSM Edition</span>
            </div>
          </div>
        </div>

        {/* Packaging Specs */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-[#3D6B5E]/15 space-y-1.5">
            <Layers className="w-5 h-5 text-[#3D6B5E]" />
            <h4 className="font-display font-bold text-[#2A4B42]">
              Unified Palette
            </h4>
            <p className="text-xs text-[#3D6B5E]">
              Eucalyptus Teal (#3D6B5E) &amp; Warm Cream (#F5E6D3) A2 dieline.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#3D6B5E]/15 space-y-1.5">
            <Box className="w-5 h-5 text-[#3D6B5E]" />
            <h4 className="font-display font-bold text-[#2A4B42]">
              300 GSM Keepsake Box
            </h4>
            <p className="text-xs text-[#3D6B5E]">
              Custom window display box with anti-rotation inner pedestal.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#3D6B5E]/15 space-y-1.5">
            <ShieldCheck className="w-5 h-5 text-[#3D6B5E]" />
            <h4 className="font-display font-bold text-[#2A4B42]">
              Safety &amp; Care
            </h4>
            <p className="text-xs text-[#3D6B5E]">
              Wipe with soft dry cloth, avoid direct sunlight. Ages 3+.
            </p>
          </div>
        </div>
      </section>

      <footer className="text-center py-6 text-xs text-[#3D6B5E]/70 border-t border-[#3D6B5E]/10">
        © 2026 WildSculpt Studio • Preserving Nature with Miniature
      </footer>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, MotionConfig } from "framer-motion";
import { CameraPortal } from './Adventure';
import About from './About';
import {
  Sparkles,
  ShieldCheck,
  Rotate3d,
  Award,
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
    image: (import.meta.env.BASE_URL + "card-front.jpg"),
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

// --- MAIN APP ---
export default function App() {
  const [about, setAbout] = useState(() => ['#about', '#editions'].includes(location.hash));
  const [summon, setSummon] = useState(null);
  useEffect(() => {
    const navigate = () => { setAbout(['#about', '#editions'].includes(location.hash)); if (location.hash === '#about' || location.hash === '#home') window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: pageProgress, scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 750], [0, 140]);
  const heroRotate = useTransform(scrollY, [0, 750], [0, -12]);
  const ribbonX = useTransform(pageProgress, [0, 1], ['8%', '-35%']);
  const viewerRef = useRef(null);

  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [collectorName, setCollectorName] = useState("");

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x, y });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#FBF6EF] text-[#1F352E]">
      <motion.div className="scroll-progress" style={{ scaleX: pageProgress }} />
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FBF6EF]/85 border-b border-[#3D6B5E]/15">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <img className="brand-logo" src={import.meta.env.BASE_URL + "logo.jpg"} alt="WildSculpt Studio logo" />
            <h1 className="font-display text-base sm:text-lg font-bold tracking-wider text-[#2A4B42]">
              WILDSCULPT STUDIO
            </h1>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#3D6B5E]">
              Preserving Nature with Miniature
            </p>
          </div>
          <nav className="site-nav" aria-label="Main navigation"><a href="#home" aria-current={!about ? "page" : undefined}>Collection</a><a href="#about" aria-current={about ? "page" : undefined}>About us</a></nav><span className="verified-badge inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3D6B5E] text-[#F5E6D3]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96E]" /> #001 Verified
          </span>
        </div>
      </header>

      {about && <About editions={EDITIONS} />}
      <main hidden={about}>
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
            <strong>WildSculpt Eevee Miniature</strong>. Inspect the 3D box,
            explore the packaging, flip your collector's card, and explore all 8
            Eeveelution vault editions.
          </p>
          <a className="adventure-link" href="#about">Explore the collection &rarr;</a>

        </motion.div>

        {/* 3D Model Viewer */}
        <motion.div
          style={{ y: reduceMotion ? 0 : heroY, rotate: reduceMotion ? 0 : heroRotate }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <model-viewer
            ref={viewerRef}
            src={import.meta.env.BASE_URL + "eevee-box.glb"}
            alt="WildSculpt Eevee packaging in 3D"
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

      <div className="wild-ribbon" aria-hidden="true"><motion.div style={{ x: reduceMotion ? 0 : ribbonX }}>FROM THE FOREST ✳ INTO YOUR WORLD ✳ FROM THE FOREST ✳ INTO YOUR WORLD ✳</motion.div></div>

      {/* 2. ACETERNITY-STYLE 3D TILT + FLIP COLLECTABLE CARD */}
      <motion.section initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .8 }} className="max-w-5xl mx-auto px-4 py-12">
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
                    src={import.meta.env.BASE_URL + "card-front.jpg"}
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
                    src={import.meta.env.BASE_URL + "card-back.jpg"}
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
              Botanical Holo Card</h3>
            <button className="edition-action" onClick={() => setSummon(EDITIONS[0])}>Open Eevee camera companion</button>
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
      </motion.section>

      {/* 4. DIGITAL OWNER'S CERTIFICATE + PACKAGING SPECS */}
      <motion.section initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .8 }} className="max-w-5xl mx-auto px-4 pb-16 space-y-8">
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

      </motion.section>

      </main>
      {summon && <CameraPortal item={summon} onClose={() => setSummon(null)} />}
      <footer className="text-center py-6 text-xs text-[#3D6B5E]/70 border-t border-[#3D6B5E]/10">
        © 2026 WildSculpt Studio • Preserving Nature with Miniature
      </footer>
    </div>
    </MotionConfig>
  );
}

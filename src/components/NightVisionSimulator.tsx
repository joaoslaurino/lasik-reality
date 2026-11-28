"use client";

import { useState, type ReactNode } from "react";
import { useLang } from "@/contexts/LanguageContext";

/**
 * Interactive night-driving scene: left side = normal vision, right side = vision with a chosen
 * post-LASIK aberration. Drawn entirely in SVG (no photos → no copyright issues, tiny file size).
 * This is an artistic illustration, not a medical reproduction.
 */

type Effect = "halos" | "starbursts" | "ghosting" | "all";

type Light = { x: number; y: number; r: number; color: string };

const W = 800;
const H = 450;

// Deterministic pseudo-random (same result on server and client).
function lcg(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const buildings = (() => {
  const rnd = lcg(7);
  const list: { x: number; w: number; h: number; windows: { x: number; y: number }[] }[] = [];
  let x = 0;
  while (x < W) {
    const w = 40 + Math.floor(rnd() * 50);
    const h = 70 + Math.floor(rnd() * 110);
    const windows: { x: number; y: number }[] = [];
    for (let wy = 250 - h + 10; wy < 240; wy += 14) {
      for (let wx = x + 6; wx < x + w - 8; wx += 11) {
        if (rnd() < 0.16) windows.push({ x: wx, y: wy });
      }
    }
    list.push({ x, w, h, windows });
    x += w + 2;
  }
  return list;
})();

// Main light sources (street lamps, cars, traffic light, moon).
const lamps: Light[] = [
  { x: 130, y: 150, r: 7, color: "#ffd38a" },
  { x: 232, y: 196, r: 5, color: "#ffd38a" },
  { x: 298, y: 222, r: 3.5, color: "#ffd38a" },
  { x: 338, y: 238, r: 2.5, color: "#ffd38a" },
  { x: 670, y: 150, r: 7, color: "#ffd38a" },
  { x: 568, y: 196, r: 5, color: "#ffd38a" },
  { x: 502, y: 222, r: 3.5, color: "#ffd38a" },
  { x: 462, y: 238, r: 2.5, color: "#ffd38a" },
];
const otherLights: Light[] = [
  // oncoming car (close)
  { x: 318, y: 352, r: 8, color: "#f4f8ff" },
  { x: 372, y: 352, r: 8, color: "#f4f8ff" },
  // oncoming car (far)
  { x: 383, y: 270, r: 3, color: "#f4f8ff" },
  { x: 396, y: 270, r: 3, color: "#f4f8ff" },
  // car ahead — tail lights
  { x: 468, y: 318, r: 5, color: "#ff4a3d" },
  { x: 512, y: 318, r: 5, color: "#ff4a3d" },
  // traffic light
  { x: 606, y: 170, r: 5, color: "#52ffa0" },
  // moon
  { x: 708, y: 62, r: 10, color: "#f3f1e4" },
];
const mainLights = [...lamps, ...otherLights];
const windowLights: Light[] = buildings.flatMap((b) =>
  b.windows.map((w) => ({ x: w.x + 2.5, y: w.y + 3, r: 1.6, color: "#ffcf7a" }))
);

/** Scene without light sources. */
function Scene() {
  return (
    <>
      <rect width={W} height={H} fill="url(#nvs-sky)" />
      {buildings.map((b, i) => (
        <rect key={i} x={b.x} y={250 - b.h} width={b.w} height={b.h} fill="#0b1422" />
      ))}
      {/* Road */}
      <polygon points={`0,${H} ${W},${H} 420,250 380,250`} fill="#111722" />
      <rect y={250} width={W} height={2} fill="#1a2232" />
      {/* Lane markings */}
      {[0, 1, 2, 3, 4].map((i) => {
        const t0 = i / 5;
        const t1 = t0 + 0.09;
        const y0 = 250 + (H - 250) * t0 ** 1.6;
        const y1 = 250 + (H - 250) * t1 ** 1.6;
        const w0 = 1 + 7 * t0;
        const w1 = 1 + 7 * t1;
        return (
          <polygon
            key={i}
            points={`${400 - w0 / 2},${y0} ${400 + w0 / 2},${y0} ${400 + w1 / 2},${y1} ${400 - w1 / 2},${y1}`}
            fill="#4a5262"
          />
        );
      })}
      {/* Lamp posts */}
      {lamps.map((l, i) => (
        <line key={i} x1={l.x} y1={l.y} x2={l.x} y2={l.y + l.r * 18} stroke="#1c2433" strokeWidth={l.r * 0.6} />
      ))}
      {/* Car bodies */}
      <rect x={300} y={330} width={90} height={34} rx={8} fill="#0d121b" />
      <rect x={455} y={300} width={70} height={26} rx={6} fill="#0d121b" />
      {/* Traffic light box */}
      <rect x={598} y={150} width={16} height={34} rx={3} fill="#121a26" />
      <line x1={606} y1={184} x2={606} y2={250} stroke="#1c2433" strokeWidth={3} />
    </>
  );
}

function lightsNormal(lights: Light[]) {
  return lights.map((l, i) => (
    <g key={i}>
      <circle cx={l.x} cy={l.y} r={l.r * 2} fill={l.color} opacity={0.25} filter="url(#nvs-blur-sm)" />
      <circle cx={l.x} cy={l.y} r={l.r} fill={l.color} />
    </g>
  ));
}

function lightsHalos(lights: Light[]) {
  return lights.map((l, i) => (
    <g key={i}>
      <circle cx={l.x} cy={l.y} r={l.r * 4} fill={l.color} opacity={0.28} filter="url(#nvs-blur-md)" />
      <circle
        cx={l.x}
        cy={l.y}
        r={Math.min(l.r * 5.5, 42)}
        fill="none"
        stroke={l.color}
        strokeWidth={l.r * 0.9}
        opacity={0.35}
        filter="url(#nvs-blur-md)"
      />
      <circle cx={l.x} cy={l.y} r={l.r * 1.3} fill={l.color} />
    </g>
  ));
}

function lightsStarbursts(lights: Light[]) {
  return lights.map((l, i) => {
    const rnd = lcg(i + 11);
    const rays = 16;
    return (
      <g key={i}>
        <g filter="url(#nvs-blur-xs)">
          {Array.from({ length: rays }, (_, k) => {
            const a = (k / rays) * Math.PI * 2 + rnd() * 0.25;
            const len = Math.min(l.r * (7 + rnd() * 10), 95);
            return (
              <line
                key={k}
                x1={l.x}
                y1={l.y}
                x2={l.x + Math.cos(a) * len}
                y2={l.y + Math.sin(a) * len}
                stroke={l.color}
                strokeWidth={0.6 + rnd() * 0.9}
                strokeLinecap="round"
                opacity={0.35 + rnd() * 0.35}
              />
            );
          })}
        </g>
        <circle cx={l.x} cy={l.y} r={l.r * 2.5} fill={l.color} opacity={0.35} filter="url(#nvs-blur-sm)" />
        <circle cx={l.x} cy={l.y} r={l.r * 1.2} fill={l.color} />
      </g>
    );
  });
}

function sceneFor(effect: Effect): ReactNode {
  if (effect === "ghosting") {
    const base = (
      <>
        <Scene />
        {lightsNormal(windowLights)}
        {lightsNormal(mainLights)}
      </>
    );
    return (
      <>
        {base}
        <g transform="translate(9,-6)" opacity={0.4}>{base}</g>
        <g transform="translate(-5,4)" opacity={0.2}>{base}</g>
      </>
    );
  }
  if (effect === "all") {
    const base = (
      <>
        <Scene />
        {lightsHalos(windowLights)}
        {lightsHalos(mainLights)}
        {lightsStarbursts(mainLights)}
      </>
    );
    return (
      <>
        {base}
        <g transform="translate(8,-5)" opacity={0.3}>{base}</g>
        <rect width={W} height={H} fill="#cfd8e6" opacity={0.05} />
      </>
    );
  }
  const lightsFn = effect === "halos" ? lightsHalos : lightsStarbursts;
  return (
    <>
      <Scene />
      {lightsFn(windowLights)}
      {lightsFn(mainLights)}
      {effect === "halos" && <rect width={W} height={H} fill="#cfd8e6" opacity={0.04} />}
    </>
  );
}

const text = {
  en: {
    normal: "Normal vision",
    affected: "After LASIK (simulation)",
    effects: { halos: "Halos", starbursts: "Starbursts", ghosting: "Double vision", all: "All combined" },
    slider: "Drag to compare",
    note: "Artistic simulation for illustration. Symptoms and their intensity vary from person to person.",
  },
  pt: {
    normal: "Visão normal",
    affected: "Após o LASIK (simulação)",
    effects: { halos: "Halos", starbursts: "Raios de luz", ghosting: "Visão dupla", all: "Todos juntos" },
    slider: "Arraste para comparar",
    note: "Simulação artística para ilustração. Os sintomas e sua intensidade variam de pessoa para pessoa.",
  },
};

export default function NightVisionSimulator() {
  const { lang } = useLang();
  const t = text[lang];
  const [effect, setEffect] = useState<Effect>("halos");
  const [split, setSplit] = useState(50);

  return (
    <div>
      {/* Effect selector */}
      <div className="flex flex-wrap gap-2 mb-4" role="radiogroup">
        {(Object.keys(t.effects) as Effect[]).map((key) => (
          <button
            key={key}
            role="radio"
            aria-checked={effect === key}
            onClick={() => setEffect(key)}
            className={`text-sm font-semibold px-4 py-2 rounded-full border transition-colors ${
              effect === key
                ? "bg-brand text-white border-brand"
                : "border-brand-ink/30 text-brand-ink hover:bg-brand-ink/10"
            }`}
          >
            {t.effects[key]}
          </button>
        ))}
      </div>

      {/* Scene */}
      <div className="relative rounded-2xl overflow-hidden shadow-xl select-none aspect-video bg-[#05090f]">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="nvs-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#03060c" />
              <stop offset="0.55" stopColor="#0b1526" />
              <stop offset="1" stopColor="#0b1526" />
            </linearGradient>
            <filter id="nvs-blur-xs" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.6" />
            </filter>
            <filter id="nvs-blur-sm" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" />
            </filter>
            <filter id="nvs-blur-md" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <clipPath id="nvs-clip">
              <rect x={(split / 100) * W} y={0} width={W} height={H} />
            </clipPath>
          </defs>

          {/* Normal (full) */}
          <Scene />
          {lightsNormal(windowLights)}
          {lightsNormal(mainLights)}

          {/* Affected (right side) */}
          <g clipPath="url(#nvs-clip)">{sceneFor(effect)}</g>
        </svg>

        {/* Divider */}
        <div className="absolute inset-y-0 w-0.5 bg-white/80 pointer-events-none" style={{ left: `${split}%` }}>
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-9 h-9 rounded-full bg-white text-brand shadow-lg flex items-center justify-center text-sm font-bold">
            ⇆
          </span>
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 text-[11px] sm:text-xs font-semibold uppercase tracking-wide bg-black/50 text-white/90 px-2 py-1 rounded">
          {t.normal}
        </span>
        <span className="absolute top-3 right-3 text-[11px] sm:text-xs font-semibold uppercase tracking-wide bg-black/50 text-white/90 px-2 py-1 rounded">
          {t.affected}
        </span>

        {/* Invisible range input over the image: drag anywhere, keyboard accessible */}
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={t.slider}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <p className="text-xs text-subtle mt-3">
        {t.slider} · {t.note}
      </p>
    </div>
  );
}

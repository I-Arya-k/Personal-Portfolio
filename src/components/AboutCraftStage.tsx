"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";

type BreakpointMode = "mobile" | "tablet" | "desktop";

const BREAKPOINTS: {
  id: BreakpointMode;
  label: string;
  width: string;
  cols: string;
}[] = [
  { id: "mobile", label: "Mobile · 375px", width: "375px", cols: "1 Column" },
  { id: "tablet", label: "Tablet · 768px", width: "768px", cols: "2 Columns" },
  { id: "desktop", label: "Desktop · 1280px", width: "1280px", cols: "3 Columns" }
];

const CRAFT_LAYERS = [
  {
    num: "01",
    title: "Semantic HTML5 & Accessibility",
    detail: "Landmarks, keyboard focus paths, and readable document flow come before visual polish."
  },
  {
    num: "02",
    title: "Fluid CSS Grid & Breakpoints",
    detail: "Intrinsic clamp() typography and responsive grids tested cleanly from 360px phones up."
  },
  {
    num: "03",
    title: "Tactile React & Next.js UI",
    detail: "Component states, interactive controls, and GPU-smooth 3D & micro-motion transitions."
  },
  {
    num: "04",
    title: "Real Client & Academic Stacks",
    detail: "Connecting polished frontends to AI-assisted PHP uploads, ASP.NET Core MVC, and SQLite."
  }
];

function AnimatedNumber({ target }: { target: string }) {
  const numValue = Number.parseInt(target, 10);
  const isNumeric = !Number.isNaN(numValue) && String(numValue) === target;
  const [display, setDisplay] = useState(isNumeric ? "0" : target);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isNumeric) return;
    const node = elRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        const start = performance.now();
        const duration = numValue > 100 ? 850 : 520;

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = Math.round(eased * numValue);
          setDisplay(String(current));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isNumeric, numValue, target]);

  return <span ref={elRef}>{display}</span>;
}

export default function AboutCraftStage() {
  const [bp, setBp] = useState<BreakpointMode>("desktop");
  const [activeLayer, setActiveLayer] = useState(0);

  const activeBpMeta = BREAKPOINTS.find((item) => item.id === bp) || BREAKPOINTS[2];

  return (
    <div className="space-y-8">
      {/* Interactive Bento Grid */}
      <div className="about-bento-grid">
        {/* Left Tile: Live Responsive Breakpoint Morph Lab */}
        <article className="craft-bento-card" aria-label="Interactive responsive layout demonstration">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="mono text-[11px] text-[var(--accent)]">
                01 · INTERACTIVE LAYOUT LAB
              </span>
              <h2 className="font-serif text-2xl mt-1">Design-First Responsiveness</h2>
            </div>
            <span className="mono text-[10px] px-2.5 py-1 rounded-full border border-[var(--line)] text-[var(--mute)]">
              {activeBpMeta.width} · {activeBpMeta.cols}
            </span>
          </div>

          <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed">
            Switch viewports to inspect how page hierarchy, navigation, and card grids adapt cleanly
            across breakpoints.
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4" role="group" aria-label="Viewport size switcher">
            {BREAKPOINTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setBp(item.id)}
                className={`filter-btn ${bp === item.id ? "active" : ""}`}
              >
                {item.id}
              </button>
            ))}
          </div>

          {/* Live Morphing Mini Wireframe */}
          <div className="bp-stage mt-4">
            <div className={`bp-frame bp-frame--${bp}`}>
              <div className="bp-frame-bar">
                <div className="flex items-center gap-1.5">
                  <span className="bp-dot" />
                  <span className="bp-dot" />
                  <span className="bp-dot" />
                </div>
                <span className="mono text-[9px] opacity-70">{activeBpMeta.width}</span>
              </div>

              <div className="bp-frame-nav">
                <span className="bp-logo-pill" />
                {bp === "mobile" ? (
                  <span className="bp-hamburger" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                ) : (
                  <div className="flex gap-1.5">
                    <span className="bp-nav-pill" />
                    <span className="bp-nav-pill" />
                    <span className="bp-nav-pill" />
                  </div>
                )}
              </div>

              <div className={`bp-frame-grid bp-frame-grid--${bp}`}>
                <div className="bp-cell bp-cell-accent">
                  <span className="bp-line w-2/3" />
                  <span className="bp-line w-1/2 opacity-60" />
                </div>
                <div className="bp-cell">
                  <span className="bp-line w-3/4" />
                  <span className="bp-line w-2/5 opacity-60" />
                </div>
                <div className="bp-cell">
                  <span className="bp-line w-1/2" />
                  <span className="bp-line w-3/5 opacity-60" />
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Right Tile: Interactive Practice & Education Stack */}
        <article className="craft-bento-card" aria-label="Frontend engineering layers and education">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="mono text-[11px] text-[var(--accent)]">
                02 · EDUCATION & STACK LAYERS
              </span>
              <h2 className="font-serif text-2xl mt-1">{PROFILE.education}</h2>
            </div>
            <span className="mono text-[10px] px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              Class of {PROFILE.graduationYear}
            </span>
          </div>

          <p className="text-sm text-[var(--mute)] mt-2 leading-relaxed">
            BSc (Hons) IT coursework paired with real client builds across Kathmandu. Inspect each
            engineering layer:
          </p>

          <div className="mt-4 space-y-2">
            {CRAFT_LAYERS.map((layer, index) => {
              const isOpen = activeLayer === index;
              return (
                <button
                  key={layer.num}
                  type="button"
                  onClick={() => setActiveLayer(index)}
                  className={`layer-row ${isOpen ? "is-active" : ""}`}
                >
                  <div className="flex items-center justify-between gap-3 w-full">
                    <div className="flex items-center gap-3 text-left">
                      <span className="mono text-[11px] text-[var(--accent)]">{layer.num}</span>
                      <span className="font-medium text-sm">{layer.title}</span>
                    </div>
                    <span className="mono text-[11px] opacity-60">{isOpen ? "−" : "+"}</span>
                  </div>
                  {isOpen && (
                    <p className="mt-2 text-xs text-[var(--mute)] text-left leading-relaxed m-0">
                      {layer.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </article>
      </div>

      {/* Animated Stat Strip */}
      <div className="bento-stats-grid">
        {PROFILE.stats.map((stat) => (
          <div key={stat.label} className="bento-stat-tile">
            <b className="font-serif">
              <AnimatedNumber target={stat.value} />
            </b>
            <span className="mono">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

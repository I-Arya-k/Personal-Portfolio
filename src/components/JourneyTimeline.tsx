"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";

const MILESTONE_TAGS: string[][] = [
  ["Responsive Frontend", "HTML / CSS / JS", "AI-Assisted PHP Panels", "File Uploads"],
  ["BSc (Hons) IT", "Software Architecture", "ASP.NET Core MVC", "SQLite"],
  ["National Creative School", "Mathematics & Computing", "Problem Solving"]
];

export default function JourneyTimeline() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [progressPct, setProgressPct] = useState(18);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const ratio = Math.min(1, Math.max(0.08, (vh * 0.72 - rect.top) / (rect.height * 0.9)));
      setProgressPct(Math.round(ratio * 100));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div ref={sectionRef} className="journey-shell">
      <div className="journey-rail" aria-hidden="true">
        <div className="journey-rail-fill" style={{ height: `${progressPct}%` }} />
      </div>

      <div className="journey-deck">
        {PROFILE.journey.map((step, index) => {
          const isActive = activeIndex === index;
          const tags = MILESTONE_TAGS[index] ?? [];
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`journey-card ${isActive ? "is-active" : ""}`}
            >
              <span className={`journey-node ${step.highlight ? "is-current" : ""}`} aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono text-[11px] text-[#ffb21e]">{step.aboutPeriod}</span>
                {step.highlight && (
                  <span className="mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#ffb21e]/15 text-[#ffb21e] border border-[#ffb21e]/30">
                    Current Focus
                  </span>
                )}
              </div>

              <h3 className="font-serif text-2xl mt-2 text-left text-[var(--inv-fg)]">
                {step.title}
              </h3>

              <p className="mt-2 text-sm text-[var(--inv-mute)] text-left leading-relaxed">
                {step.aboutDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="mono text-[10px] px-2.5 py-1 rounded-full border border-[var(--line)] text-[var(--inv-mute)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

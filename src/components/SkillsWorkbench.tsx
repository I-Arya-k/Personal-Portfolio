"use client";

import { useState } from "react";
import { PROFILE, type SkillItem } from "@/data/profile";
import { useUI } from "@/hooks/useTheme";

const RADIUS_CHOICES = [
  { label: "Sharp", value: "6px" },
  { label: "Soft", value: "16px" },
  { label: "Round", value: "26px" }
];

const ACCENT_HEX = {
  champagne: { light: "#000000", dark: "#ecebe6" },
  terracotta: { light: "#d9442f", dark: "#ff7a66" },
  sage: { light: "#0b7a75", dark: "#3fd0c4" }
} as const;

export default function SkillsWorkbench() {
  const { theme, toggleTheme, accent, setAccent, radius, setRadius, showToast } = useUI();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem & { panelTitle: string; applied: string[] }>(() => {
    const firstPanel = PROFILE.skillPanels[0];
    return {
      ...firstPanel.items[0],
      panelTitle: firstPanel.title,
      applied: firstPanel.links.map((l) => l.label)
    };
  });
  const [specimenToggle, setSpecimenToggle] = useState(true);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");

  const flattenedSkills = Array.from(
    new Map(
      PROFILE.skillPanels.flatMap((panel) =>
        panel.items.map((item) => [
          item.name,
          {
            ...item,
            panelTitle: panel.title,
            applied: panel.links.map((l) => l.label)
          }
        ])
      )
    ).values()
  );

  const visibleSkills =
    activeCategory === "All"
      ? flattenedSkills
      : flattenedSkills.filter((skill) => skill.panelTitle === activeCategory);

  const activeAccentHex = ACCENT_HEX[accent][theme];

  const handleCopyTokens = async () => {
    const cssSnippet = `:root {\n  --theme: ${theme};\n  --accent: ${activeAccentHex};\n  --radius-ui: ${radius};\n}`;
    try {
      await navigator.clipboard.writeText(cssSnippet);
      showToast("Copied CSS design tokens");
    } catch {
      showToast("Ready to copy tokens");
    }
  };

  return (
    <div className="two-col">
      {/* Left: Interactive Skill Matrix + Applied-In Inspector */}
      <div>
        <p className="big">
          Modern UI tooling paired with <em>semantic fundamentals</em>.
        </p>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter skills by group">
          {["All", ...PROFILE.skillPanels.map((p) => p.title)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                onMouseEnter={() => setSelectedSkill(skill)}
                className={`skill-chip-btn ${isSelected ? "is-selected" : ""}`}
              >
                <span className="font-medium">{skill.name}</span>
                <span className="mono text-[10px] opacity-75">{skill.note}</span>
              </button>
            );
          })}
        </div>

        {/* Live Selected Skill Inspector */}
        <div className="skill-inspector mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="mono text-[11px] text-[var(--accent)]">
              SELECTED TOOL · {selectedSkill.panelTitle.toUpperCase()}
            </span>
            <span className="mono text-[11px] text-[var(--mute)]">{selectedSkill.note}</span>
          </div>
          <h3 className="font-serif text-2xl">{selectedSkill.name}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="mono text-[10px] text-[var(--mute)]">APPLIED IN:</span>
            {selectedSkill.applied.map((target) => (
              <a
                key={target}
                href="#work"
                className="text-xs px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--surface-elev)] no-underline hover:border-[var(--accent)] transition-colors"
              >
                {target}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Live UI Token Workbench + Responsive Miniature UI Card */}
      <aside className="craft-bento-card" aria-label="Interactive UI design system workbench">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="mono text-[11px] text-[var(--accent)]">LIVE UI TOKEN WORKBENCH</span>
          <div className="flex items-center gap-2">
            <button type="button" className="copy-btn" onClick={toggleTheme}>
              Mode: {theme}
            </button>
            <button type="button" className="copy-btn" onClick={handleCopyTokens}>
              Copy CSS
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="mono text-[10px] text-[var(--mute)] block mb-1.5">ACCENT TONE</span>
              <div className="flex flex-wrap gap-1.5">
                {(["champagne", "terracotta", "sage"] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setAccent(choice)}
                    className={`filter-btn ${accent === choice ? "active" : ""}`}
                  >
                    {{ champagne: "mono", terracotta: "coral", sage: "teal" }[choice]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mono text-[10px] text-[var(--mute)] block mb-1.5">
                CORNER RADIUS ({radius})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {RADIUS_CHOICES.map((choice) => (
                  <button
                    key={choice.value}
                    type="button"
                    onClick={() => setRadius(choice.value)}
                    className={`filter-btn ${radius === choice.value ? "active" : ""}`}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Component Specimen reacting immediately to tokens + user controls */}
          <div
            className="workbench-specimen"
            style={{ padding: density === "compact" ? "14px" : "20px" }}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="mono text-[10px] px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                LIVE SPECIMEN · {activeAccentHex}
              </span>
              <button
                type="button"
                className="mono text-[10px] text-[var(--mute)] underline bg-transparent border-0 cursor-pointer"
                onClick={() =>
                  setDensity((prev) => (prev === "comfortable" ? "compact" : "comfortable"))
                }
              >
                Density: {density}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-serif text-lg m-0 leading-tight">Component Surface</p>
                <p className="text-xs text-[var(--mute)] m-0 mt-1">
                  Adapts radius, theme contrast, and spacing live.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={specimenToggle}
                aria-label="Toggle interactive preview switch"
                onClick={() => setSpecimenToggle((prev) => !prev)}
                className={`workbench-switch ${specimenToggle ? "is-on" : ""}`}
              >
                <span />
              </button>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
              <span className="mono text-[10px] text-[var(--mute)]">
                STATE: {specimenToggle ? "INTERACTIVE ON" : "STANDBY"}
              </span>
              <a href="#work" className="btn sm p">
                Inspect Live Builds ↑
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

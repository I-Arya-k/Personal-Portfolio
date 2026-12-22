"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { useUI } from "@/hooks/useTheme";

interface PaletteItem {
  label: string;
  hint: string;
  anchor?: string;
  action?: "copy" | "theme";
}

export default function CommandPalette() {
  const { cmdOpen, setCmdOpen, toggleTheme, theme, showToast } = useUI();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(() => {
    const sections: PaletteItem[] = [
      { label: "Home", hint: "Section", anchor: "#home" },
      { label: "About", hint: "Section", anchor: "#about" },
      { label: "My Projects", hint: "Section", anchor: "#work" },
      { label: "Skills & Theme Studio", hint: "Section", anchor: "#skills" },
      { label: "Journey Timeline", hint: "Section", anchor: "#journey" },
      { label: "Contact", hint: "Section", anchor: "#contact" }
    ];
    const projectLinks: PaletteItem[] = PROJECTS.map((p) => ({
      label: `${p.number} · ${p.title}`,
      hint: "Projects Ring",
      anchor: "#work"
    }));
    const actions: PaletteItem[] = [
      { label: `Copy Email (${PROFILE.email})`, hint: "Action", action: "copy" },
      { label: "Toggle Dark / Light Theme", hint: "Action", action: "theme" }
    ];
    return [...sections, ...projectLinks, ...actions];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (cmdOpen) {
      setQuery("");
      const id = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(id);
    }
  }, [cmdOpen]);

  function handleSelect(item: PaletteItem) {
    if (item.anchor) {
      setCmdOpen(false);
      document.querySelector(item.anchor)?.scrollIntoView({ behavior: "smooth" });
    } else if (item.action === "copy") {
      navigator.clipboard?.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
      setCmdOpen(false);
    } else if (item.action === "theme") {
      const next = theme === "dark" ? "light" : "dark";
      toggleTheme();
      showToast(`Switched to ${next} theme`);
    }
  }

  return (
    <div
      className={`cmd-backdrop${cmdOpen ? " open" : ""}`}
      aria-hidden={cmdOpen ? "false" : "true"}
      onClick={(e) => {
        if (e.target === e.currentTarget) setCmdOpen(false);
      }}
    >
      <div className="cmd-box" role="dialog" aria-label="Quick navigation">
        <div className="cmd-search-row">
          <span className="mono" style={{ color: "var(--accent)" }}>
            Jump
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or action..."
            autoComplete="off"
          />
          <button
            type="button"
            className="mini-btn"
            onClick={() => setCmdOpen(false)}
          >
            Esc
          </button>
        </div>
        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div style={{ padding: "14px", color: "var(--mute)", fontSize: "14px" }}>
              No matching destination found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.label}
                className="cmd-item"
                type="button"
                onClick={() => handleSelect(item)}
              >
                <span>{item.label}</span>
                <span className="mono">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

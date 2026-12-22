"use client";

import { useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import { useUI } from "@/hooks/useTheme";

export default function BusinessCard3D() {
  const { showToast } = useUI();
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 22}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 18}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  }

  function handlePointerLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }

  function handleCopyEmail(e: React.MouseEvent) {
    e.stopPropagation();
    navigator.clipboard?.writeText(PROFILE.email);
    showToast(`Copied ${PROFILE.email}`);
  }

  return (
    <div className="scene">
      <div
        ref={cardRef}
        className={`cd${flipped ? " fl" : ""}`}
        id="cd"
        role="button"
        tabIndex={0}
        aria-label="Interactive silver and black business card — click to flip"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest?.(".card-copy-trigger")) return;
          setFlipped((prev) => !prev);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
      >
        <div className="fc f">
          <div className="t">
            <span className="mono">Portfolio — 2026</span>
            <span className="ak">AK</span>
          </div>
          <div>
            <div className="nm">{PROFILE.name}</div>
            <div className="mono" style={{ opacity: 0.72, marginTop: "6px" }}>
              {PROFILE.role} · Nepal
            </div>
          </div>
        </div>
        <div className="fc b">
          <span className="mono" style={{ color: "#cfa978" }}>
            Let’s talk
          </span>
          <div className="card-back-rows">
            <button
              className="card-copy-trigger"
              type="button"
              title="Copy email"
              onClick={handleCopyEmail}
            >
              {PROFILE.email} (copy)
            </button>
            <span>{PROFILE.phone}</span>
            <span>{PROFILE.githubLabel}</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>
      <div className="hint mono">↻ move to tilt · click to flip</div>
    </div>
  );
}

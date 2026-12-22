"use client";

import { useState } from "react";
import type { ProjectDemoType } from "@/data/projects";

const SHANGRILA_SLIDES = [
  {
    tag: "01 / Tour Packages",
    title: "Package Catalog & Itineraries",
    body: "Multi-page tour layouts designed for clear browsing of routes, highlights, and pricing tiers across desktop and mobile."
  },
  {
    tag: "02 / Agency Services",
    title: "Travel Services & Support",
    body: "Dedicated service pages organizing ticketing, guided trips, and custom travel planning without visual clutter."
  },
  {
    tag: "03 / Galleries",
    title: "Destination Image Galleries",
    body: "Interactive JavaScript gallery views showcasing destinations cleanly with responsive grid spacing."
  },
  {
    tag: "04 / PHP Panel",
    title: "Content & Upload Panel",
    body: "AI-assisted PHP backend tools enabling package updates and media uploads without editing source code."
  }
];

const AABHA_DIVISIONS = [
  {
    num: "01",
    title: "Media",
    body: "Campaign production and corporate media coverage presented with clean editorial spacing."
  },
  {
    num: "02",
    title: "Advertising",
    body: "Brand promotion and client ad showcases built with responsive component grids."
  },
  {
    num: "03",
    title: "IT Hardware",
    body: "Structured product and infrastructure catalog integrated under the main navigation."
  },
  {
    num: "04",
    title: "Consultancy & PHP",
    body: "Advisory services paired with an AI-assisted PHP admin panel for uploads."
  }
];

const EDUNEXUS_STEPS = [
  {
    label: "01 Browse",
    tag: "Step 01 · MVC Catalog",
    title: "Browse Available Courses",
    body: "Learners explore structured course listings rendered through ASP.NET Core MVC views and clean card hierarchy."
  },
  {
    label: "02 Enroll",
    tag: "Step 02 · Enrollment",
    title: "Enroll & Track Progress",
    body: "Students enroll in selected courses, linking their user account to course modules stored in SQLite."
  },
  {
    label: "03 Quizzes",
    tag: "Step 03 · Learning",
    title: "Structured Lessons & Quizzes",
    body: "Sequential lesson pages paired with interactive quiz modules to verify understanding per topic."
  },
  {
    label: "04 Roles",
    tag: "Step 04 · Security",
    title: "Role-Based Access Control",
    body: "C# controllers enforce distinct permissions separating student views from administrative management."
  }
];

const CLUB_ACTIVITIES = [
  { title: "Visual Arts Studio", sub: "Design & sketching", cat: "arts" },
  { title: "Web Builders Guild", sub: "Frontend & code", cat: "tech" },
  { title: "Kathmandu Heritage Walk", sub: "Culture & events", cat: "outdoor" },
  { title: "Photography Circle", sub: "Visual storytelling", cat: "arts" }
];

export default function ProjectDemo({ type }: { type: ProjectDemoType }) {
  const [deckIdx, setDeckIdx] = useState(0);
  const [fanIdx, setFanIdx] = useState(0);
  const [lmsIdx, setLmsIdx] = useState(0);
  const [clubCat, setClubCat] = useState("all");

  if (type === "shangrila") {
    const slide = SHANGRILA_SLIDES[deckIdx];
    return (
      <div className="demo-deck">
        <div className="deck-stage">
          <div className="deck-stage-top mono">
            <span className="deck-tag">{slide.tag}</span>
            <span>Interactive Deck</span>
          </div>
          <div>
            <h4>{slide.title}</h4>
            <p>{slide.body}</p>
          </div>
        </div>
        <div className="deck-controls">
          <div className="deck-dots" aria-label="Slide selector">
            {SHANGRILA_SLIDES.map((s, i) => (
              <button
                key={s.tag}
                className={i === deckIdx ? "active" : ""}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setDeckIdx(i)}
              />
            ))}
          </div>
          <div className="deck-arrows">
            <button
              className="mini-btn"
              type="button"
              onClick={() =>
                setDeckIdx((deckIdx - 1 + SHANGRILA_SLIDES.length) % SHANGRILA_SLIDES.length)
              }
            >
              ← Prev
            </button>
            <button
              className="mini-btn"
              type="button"
              onClick={() => setDeckIdx((deckIdx + 1) % SHANGRILA_SLIDES.length)}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === "aabha") {
    return (
      <div className="fan-row">
        {AABHA_DIVISIONS.map((div, i) => (
          <div
            key={div.num}
            className={`fan-blade${i === fanIdx ? " active" : ""}`}
            tabIndex={0}
            onClick={() => setFanIdx(i)}
            onPointerEnter={() => setFanIdx(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFanIdx(i);
              }
            }}
          >
            <span className="mono" style={{ color: "var(--accent)" }}>
              {div.num}
            </span>
            <div>
              <h4>{div.title}</h4>
              <p>{div.body}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "edunexus") {
    const step = EDUNEXUS_STEPS[lmsIdx];
    return (
      <div className="lms-stepper">
        <div className="lms-steps">
          {EDUNEXUS_STEPS.map((s, i) => (
            <button
              key={s.label}
              className={`lms-step-btn${i === lmsIdx ? " active" : ""}`}
              type="button"
              onClick={() => setLmsIdx(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="lms-screen">
          <span className="mono lms-tag" style={{ color: "var(--accent)" }}>
            {step.tag}
          </span>
          <div>
            <h4>{step.title}</h4>
            <p>{step.body}</p>
          </div>
        </div>
      </div>
    );
  }

  const filters = [
    { id: "all", label: "All Activities" },
    { id: "arts", label: "Arts & Design" },
    { id: "tech", label: "Tech & Code" },
    { id: "outdoor", label: "Culture & Events" }
  ];

  return (
    <div className="club-demo">
      <div className="club-filters">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`mini-btn${clubCat === f.id ? " active" : ""}`}
            type="button"
            onClick={() => setClubCat(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="club-list">
        {CLUB_ACTIVITIES.map((item) => {
          const match = clubCat === "all" || item.cat === clubCat;
          return (
            <div
              key={item.title}
              className={`club-pill-card${!match ? " muted" : ""}${
                clubCat !== "all" && match ? " matched" : ""
              }`}
            >
              <strong>{item.title}</strong>
              <span>{item.sub}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

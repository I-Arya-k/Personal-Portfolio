"use client";

import { useEffect, useState } from "react";
import AboutCraftStage from "@/components/AboutCraftStage";
import BusinessCard3D from "@/components/BusinessCard3D";
import ContactDesk from "@/components/ContactDesk";
import JourneyTimeline from "@/components/JourneyTimeline";
import LoaderCurtain from "@/components/LoaderCurtain";
import ProjectOrbit3D from "@/components/ProjectOrbit3D";
import SkillsWorkbench from "@/components/SkillsWorkbench";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

const RIBBON_ITEMS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Responsive UI",
  "PHP + MySQL",
  "UI Engineering"
];

const HERO_LENSES = [
  { label: "UI Systems", note: "Clear typography, structured spacing & live design tokens." },
  { label: "Responsive Grids", note: "Mobile-first layouts engineered across every viewport." },
  { label: "Interactive Motion", note: "GPU-smooth 3D transforms, tilts & tactile micro-states." }
];

export default function HomeClient() {
  const [heroPos, setHeroPos] = useState({ x: 32, y: 30 });
  const [activeLens, setActiveLens] = useState(0);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <LoaderCurtain />

      {/* 00 / Architectural Kinetic Hero */}
      <section id="home" aria-label="Introduction">
        <div className="wrap">
          <div className="hero-shell">
            <div
              className="hero-left hero-grid-bg"
              style={
                {
                  "--hx": `${heroPos.x}%`,
                  "--hy": `${heroPos.y}%`
                } as React.CSSProperties
              }
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                setHeroPos({ x, y });
              }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="hero-eyebrow mono">
                    <i aria-hidden="true" /> {PROFILE.location} · Open to Work
                  </span>
                  <span className="hero-coord mono" aria-hidden="true">
                    XY {String(heroPos.x).padStart(2, "0")}·{String(heroPos.y).padStart(2, "0")}
                  </span>
                </div>

                <h1 className="mt-6">
                  <span className="l">Arya</span>
                  <span className="l">Khanal</span>
                </h1>

                <p className="lead">{PROFILE.tagline}</p>

                {/* Interactive Practice Lens Pills */}
                <div className="hero-lens-box">
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Frontend focus">
                    {HERO_LENSES.map((lens, idx) => (
                      <button
                        key={lens.label}
                        type="button"
                        onClick={() => setActiveLens(idx)}
                        className={`filter-btn ${activeLens === idx ? "active" : ""}`}
                      >
                        {lens.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[var(--mute)] mt-2.5 m-0 leading-relaxed">
                    {HERO_LENSES[activeLens].note}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center">
                  <a href="#work" className="btn p">
                    Explore Projects ↓
                  </a>
                  <a href="#contact" className="btn">
                    Start a Conversation
                  </a>
                </div>
              </div>

              <div className="hero-meta-foot mono">
                <span>{PROFILE.role}</span>
                <span>{PROFILE.education}</span>
                <span>{PROFILE.email}</span>
              </div>
            </div>

            <div className="hero-right hero-studio-rings">
              <span className="studio-orbit-ring studio-orbit-ring-1" aria-hidden="true" />
              <span className="studio-orbit-ring studio-orbit-ring-2" aria-hidden="true" />
              <div className="hero-right-head mono">
                <span>00 / STUDIO CARD</span>
                <span>3D INTERACTIVE SPECIMEN</span>
              </div>
              <BusinessCard3D />
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Craft Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track mono">
          {[...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="ribbon-item">
              <b>{item}</b>
              <i className="ribbon-sep">◆</i>
            </span>
          ))}
        </div>
      </div>

      {/* 01 / Interactive Bento About Stage */}
      <section id="about" aria-labelledby="about-heading">
        <div className="wrap reveal-block" data-reveal>
          <div className="hd mono">
            <span id="about-heading">01 / ABOUT</span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </div>

          <p className="big mb-10">
            I craft <em>calm, structured frontend interfaces</em> where responsive grids, honest
            typography, and tactile micro-interactions turn real briefs into websites people enjoy
            using.
          </p>

          <AboutCraftStage />
        </div>
      </section>

      {/* 02 / Selected Work: 3D Ring Showcase */}
      <section id="work" className="inv" aria-labelledby="work-heading">
        <div className="wrap reveal-block" data-reveal>
          <div className="hd mono">
            <span id="work-heading">02 / SELECTED WORK</span>
            <span>{PROJECTS.length} PROJECTS · CLICK ANY CARD</span>
          </div>

          <ProjectOrbit3D titleTop="My" titleBottom="Projects" />
        </div>
      </section>

      {/* 03 / Interactive Component & Token Workbench */}
      <section id="skills" aria-labelledby="skills-heading">
        <div className="wrap reveal-block" data-reveal>
          <div className="hd mono">
            <span id="skills-heading">03 / TOOLBOX & TOKEN WORKBENCH</span>
            <span>{PROFILE.skillPanels.length} DISCIPLINES</span>
          </div>

          <SkillsWorkbench />
        </div>
      </section>

      {/* 04 / Interactive Scroll-Driven Journey */}
      <section id="journey" className="inv" aria-labelledby="journey-heading">
        <div className="wrap reveal-block" data-reveal>
          <div className="hd mono">
            <span id="journey-heading">04 / JOURNEY</span>
            <span>EDUCATION & WORK</span>
          </div>

          <JourneyTimeline />
        </div>
      </section>

      {/* 05 / Interactive Contact Concierge */}
      <section id="contact" aria-labelledby="contact-heading">
        <div className="wrap reveal-block" data-reveal>
          <div className="hd mono">
            <span id="contact-heading">05 / CONTACT</span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </div>

          <ContactDesk />
        </div>
      </section>
    </>
  );
}

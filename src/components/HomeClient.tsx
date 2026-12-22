"use client";

import { useEffect } from "react";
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

import Portrait from "@/components/Portrait";

export default function HomeClient() {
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

      <section id="home" aria-label="Introduction">
        <div className="wrap hero3">
          <h1><span>Arya</span><span>Khanal</span></h1>
          <Portrait />
          <div className="hero3-foot">
            <p>{PROFILE.role} in {PROFILE.location}. {PROFILE.tagline}</p>
            <p><a href="#work">See my projects</a><a href="#contact">Contact me</a></p>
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
          <div className="contact-card"><BusinessCard3D /></div>
        </div>
      </section>
    </>
  );
}

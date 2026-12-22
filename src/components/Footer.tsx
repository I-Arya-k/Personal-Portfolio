"use client";

import { PROFILE } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="inv" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap mono" style={{ textTransform: "none", letterSpacing: 0 }}>
        <span>© 2026 {PROFILE.name}</span>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{ textDecoration: "none" }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { useUI } from "@/hooks/useTheme";

const TOPICS = [
  "Client Website",
  "Frontend Internship",
  "UI Redesign",
  "Collaboration"
];

export default function ContactDesk() {
  const { showToast } = useUI();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const previewText = `Hi Arya,

My name is ${name.trim() || "[Your Name]"} (${email.trim() || "[your@email.com]"}).
Topic: ${topic}

${message.trim() || "[Your project details, internship opportunity, or timeline will preview here live.]"}

Best,
${name.trim() || "[Your Name]"}`;

  const copyValue = async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`Copied ${label}`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast(value);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please fill in your name, email, and project note.");
      return;
    }

    const subject = encodeURIComponent(`[${topic}] Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(previewText);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("Draft opened in your default mail client.");
    showToast("Opening email draft");
  };

  return (
    <div className="contact-grid">
      <div className="space-y-6">
        <div>
          <p className="big">
            Available for <em>frontend internships</em>, client builds, and UI collaborations.
          </p>
          <p className="mt-3 text-[var(--mute)] leading-relaxed">
            Based in {PROFILE.location}. Reach me directly through any channel below or preview your
            inquiry draft live before sending.
          </p>
        </div>

        <div className="contact-dock">
          <div className="contact-dock-row">
            <div>
              <span className="mono text-[10px] text-[var(--mute)] block">EMAIL</span>
              <a href={`mailto:${PROFILE.email}`} className="inline-link text-base">
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyValue(PROFILE.email, "email", "email")}
            >
              {copiedKey === "email" ? "Copied ✓" : "Copy"}
            </button>
          </div>

          <div className="contact-dock-row">
            <div>
              <span className="mono text-[10px] text-[var(--mute)] block">PHONE</span>
              <a href={PROFILE.phoneHref} className="inline-link text-base">
                {PROFILE.phone}
              </a>
            </div>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyValue(PROFILE.phone, "phone", "phone number")}
            >
              {copiedKey === "phone" ? "Copied ✓" : "Copy"}
            </button>
          </div>

          <div className="contact-dock-row">
            <div>
              <span className="mono text-[10px] text-[var(--mute)] block">GITHUB</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-link text-base"
              >
                {PROFILE.githubLabel}
              </a>
            </div>
            <span className="mono text-[10px] text-[var(--mute)]">Repositories ↗</span>
          </div>

          <div className="contact-dock-row">
            <div>
              <span className="mono text-[10px] text-[var(--mute)] block">LINKEDIN</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-link text-base"
              >
                {PROFILE.linkedinLabel}
              </a>
            </div>
            <span className="mono text-[10px] text-[var(--mute)]">Profile ↗</span>
          </div>
        </div>

        {/* Live Formatted Brief Preview */}
        <div className="letter-preview" aria-label="Live formatted email draft">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="mono text-[11px] text-[var(--accent)]">LIVE DRAFT PREVIEW</span>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyValue(previewText, "draft", "draft text")}
            >
              {copiedKey === "draft" ? "Copied ✓" : "Copy Draft"}
            </button>
          </div>
          <p>{previewText}</p>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div>
          <span className="mono text-[11px] text-[var(--mute)] block mb-2">INQUIRY TOPIC</span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select inquiry topic">
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`filter-btn ${topic === item ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="contact-name" className="mono text-xs">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Alex Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-email" className="mono text-xs">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-message" className="mono text-xs">
            Project or Role Note
          </label>
          <textarea
            id="contact-message"
            placeholder="Tell me about the project scope, role, or timeline..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="submit" className="btn p">
            Draft Email Note →
          </button>
          <p className="form-status" role="status" aria-live="polite">
            {status}
          </p>
        </div>
      </form>
    </div>
  );
}

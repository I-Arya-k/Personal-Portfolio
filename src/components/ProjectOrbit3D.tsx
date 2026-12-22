"use client";

import { useEffect, useRef, useState } from "react";
import ProjectArtwork, { type ArtworkVariant } from "@/components/ProjectArtwork";
import ProjectDemo from "@/components/ProjectDemo";
import { PROJECTS, type ProjectItem } from "@/data/projects";

interface RingSlot {
  id: string;
  project: ProjectItem;
  variant: ArtworkVariant;
}

interface ModalState {
  slot: RingSlot;
  dx: number;
  dy: number;
  startScale: number;
  closing: boolean;
}

const RING_SLOTS: RingSlot[] = ([0, 1, 2] as ArtworkVariant[]).flatMap((variant) =>
  PROJECTS.map((project) => ({
    id: `${project.slug}-v${variant}`,
    project,
    variant
  }))
);

const STEP_ANGLE = 360 / RING_SLOTS.length;

const BANNER_GRADIENTS: Record<ProjectItem["demoType"], string> = {
  shangrila: "linear-gradient(135deg, #275852 0%, #3d7d73 52%, #6da496 100%)",
  aabha: "linear-gradient(135deg, #252b3d 0%, #4b3d4f 52%, #b57b63 100%)",
  edunexus: "linear-gradient(135deg, #2b265c 0%, #484094 54%, #7a73c9 100%)",
  creativenexus: "linear-gradient(135deg, #284439 0%, #4b6e5e 52%, #ba766c 100%)"
};

export default function ProjectOrbit3D({
  titleTop = "My",
  titleBottom = "Projects"
}: {
  titleTop?: string;
  titleBottom?: string;
}) {
  const rotorRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef<number>(-18);
  const pausedRef = useRef<boolean>(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draggingRef = useRef<{
    active: boolean;
    startX: number;
    startAngle: number;
    moved: boolean;
  }>({ active: false, startX: 0, startAngle: -18, moved: false });

  const [modal, setModal] = useState<ModalState | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current && !draggingRef.current.active) {
        angleRef.current -= dt * 0.014;
      }

      if (rotorRef.current) {
        rotorRef.current.style.setProperty("--ring-angle", `${angleRef.current.toFixed(3)}deg`);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const closeModal = () => {
    setModal((prev) => {
      if (!prev || prev.closing) return prev;
      return { ...prev, closing: true };
    });

    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setModal(null);
      pausedRef.current = false;
    }, 260);
  };

  useEffect(() => {
    if (!modal) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modal]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (modal) return;
    draggingRef.current = {
      active: true,
      startX: event.clientX,
      startAngle: angleRef.current,
      moved: false
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active || modal) return;
    const dx = event.clientX - draggingRef.current.startX;
    if (Math.abs(dx) > 5) {
      draggingRef.current.moved = true;
    }
    angleRef.current = draggingRef.current.startAngle + dx * 0.28;
    if (rotorRef.current) {
      rotorRef.current.style.setProperty("--ring-angle", `${angleRef.current.toFixed(3)}deg`);
    }
  };

  const stopDrag = () => {
    draggingRef.current.active = false;
  };

  const handleCardOpen = (
    event: React.MouseEvent<HTMLButtonElement>,
    slot: RingSlot
  ) => {
    if (draggingRef.current.moved) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

    const rect = event.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const dx = originX - window.innerWidth / 2;
    const dy = originY - window.innerHeight / 2;
    const modalWidth = Math.min(760, window.innerWidth * 0.92);
    const startScale = Math.max(0.18, Math.min(0.45, rect.width / modalWidth));

    pausedRef.current = true;
    setModal({ slot, dx, dy, startScale, closing: false });
  };

  return (
    <>
      <div
        className={`ring-stage ${modal && !modal.closing ? "is-modal-open" : ""}`}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          if (!modal) pausedRef.current = false;
          stopDrag();
        }}
      >
        <div
          className="ring-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
        >
          <div className="ring-tilt">
            <div className="ring-center-title" aria-hidden="true">
              <span>{titleTop}</span>
              <span>{titleBottom}</span>
            </div>

            <div ref={rotorRef} className="ring-rotor">
              {RING_SLOTS.map((slot, index) => (
                <div
                  key={slot.id}
                  className="ring-card-slot"
                  style={{ "--card-rot": `${index * STEP_ANGLE}deg` } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className="ring-card"
                    aria-label={`${slot.project.title} — Open project overview`}
                    onClick={(e) => handleCardOpen(e, slot)}
                    onFocus={() => {
                      pausedRef.current = true;
                    }}
                    onBlur={() => {
                      if (!modal) pausedRef.current = false;
                    }}
                  >
                    <ProjectArtwork type={slot.project.demoType} variant={slot.variant} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <div
          className={`project-modal-backdrop ${modal.closing ? "is-closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className={`project-modal-shell ${modal.closing ? "is-closing" : ""}`}
            style={
              {
                "--from-dx": `${modal.dx}px`,
                "--from-dy": `${modal.dy}px`,
                "--from-scale": modal.startScale.toFixed(3)
              } as React.CSSProperties
            }
          >
            <div className={`project-modal-spin ${modal.closing ? "is-closing" : ""}`}>
              <div className="project-modal-card">
                <div
                  className="project-modal-banner"
                  style={{ background: BANNER_GRADIENTS[modal.slot.project.demoType] }}
                >
                  <span className="banner-orb banner-orb-1" aria-hidden="true" />
                  <span className="banner-orb banner-orb-2" aria-hidden="true" />
                  <button
                    type="button"
                    className="project-modal-close"
                    onClick={closeModal}
                    aria-label="Close project details"
                  >
                    ✕
                  </button>
                </div>

                <div className="project-modal-body">
                  <div className="project-modal-head">
                    <div className="project-modal-badge">
                      <ProjectArtwork
                        type={modal.slot.project.demoType}
                        variant={modal.slot.variant}
                      />
                    </div>

                    <div className="project-modal-title-group">
                      <span className="mono text-[11px] text-[var(--accent)]">
                        {modal.slot.project.number} · {modal.slot.project.categoryLabel} ·{" "}
                        {modal.slot.project.year}
                      </span>
                      <h2 id="project-modal-title" className="font-serif text-3xl mt-1">
                        {modal.slot.project.title}
                      </h2>
                      <p className="text-sm text-[var(--mute)] mt-1">
                        {modal.slot.project.meta.role} · {modal.slot.project.meta.type}
                      </p>
                    </div>
                  </div>

                  <div className="project-modal-panel">
                    <span className="mono text-[11px] text-[var(--mute)] block mb-1.5">
                      OVERVIEW
                    </span>
                    <h3 className="font-serif text-xl mb-2">
                      {modal.slot.project.bannerHeading}
                    </h3>
                    <div className="space-y-2.5 text-sm text-[var(--mute)] leading-relaxed">
                      {modal.slot.project.overviewParagraphs.map((para, idx) => (
                        <p key={idx} className="m-0">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="project-modal-meta">
                    <div>
                      <span className="mono text-[10px] text-[var(--mute)] block">STATUS</span>
                      <strong className="text-sm font-medium">
                        {modal.slot.project.meta.status}
                      </strong>
                    </div>
                    <div>
                      <span className="mono text-[10px] text-[var(--mute)] block">ROLE</span>
                      <strong className="text-sm font-medium">
                        {modal.slot.project.meta.role}
                      </strong>
                    </div>
                    <div>
                      <span className="mono text-[10px] text-[var(--mute)] block">STACK</span>
                      <strong className="text-sm font-medium">
                        {modal.slot.project.meta.stack}
                      </strong>
                    </div>
                  </div>

                  <div className="project-modal-panel">
                    <span className="mono text-[11px] text-[var(--mute)] block mb-3">
                      INTERACTIVE PREVIEW
                    </span>
                    <ProjectDemo type={modal.slot.project.demoType} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="project-modal-panel">
                      <span className="mono text-[11px] text-[var(--accent)] block mb-2">
                        {modal.slot.project.deliverablesLeft.title}
                      </span>
                      <ul className="space-y-2 text-sm text-[var(--mute)] pl-0 list-none m-0">
                        {modal.slot.project.deliverablesLeft.items.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="text-[var(--accent)]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-modal-panel">
                      <span className="mono text-[11px] text-[var(--accent)] block mb-2">
                        {modal.slot.project.deliverablesRight.title}
                      </span>
                      <ul className="space-y-2 text-sm text-[var(--mute)] pl-0 list-none m-0">
                        {modal.slot.project.deliverablesRight.items.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="text-[var(--accent)]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button type="button" onClick={closeModal} className="btn sm p">
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

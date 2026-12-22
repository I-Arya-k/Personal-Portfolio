"use client";

import { useEffect, useState, type ReactNode } from "react";
import { UIProvider, useUI } from "@/hooks/useTheme";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";

function ReadingProgressBar() {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScale(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="read-progress"
      style={{ transform: `scaleX(${scale})` }}
      aria-hidden="true"
    />
  );
}

function ToastBanner() {
  const { toastMsg } = useUI();
  return (
    <div
      className={`toast${toastMsg ? " show" : ""}`}
      role="status"
      aria-live="polite"
    >
      {toastMsg}
    </div>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <UIProvider>
      <ReadingProgressBar />
      <Navbar />
      <main id="top">{children}</main>
      <Footer />
      <CommandPalette />
      <ToastBanner />
    </UIProvider>
  );
}

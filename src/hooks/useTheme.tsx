"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode
} from "react";

export type ThemeMode = "light" | "dark";
export type AccentTint = "champagne" | "terracotta" | "sage";

interface UIContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  accent: AccentTint;
  setAccent: (accent: AccentTint) => void;
  radius: string;
  setRadius: (radius: string) => void;
  cmdOpen: boolean;
  setCmdOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toastMsg: string;
  showToast: (msg: string) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

function getSystemTheme(): ThemeMode {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "light";
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [accent, setAccent] = useState<AccentTint>("champagne");
  const [mounted, setMounted] = useState(false);

  const [radius, setRadius] = useState("16px");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToastMsg("");
    }, 2200);
  }, []);

  useEffect(() => {
    let initialTheme = getSystemTheme();
    let initialAccent: AccentTint = "champagne";
    try {
      const savedTheme = localStorage.getItem("ak-theme");
      if (savedTheme === "light" || savedTheme === "dark") initialTheme = savedTheme;
      const savedAccent = localStorage.getItem("ak-accent");
      if (savedAccent === "champagne" || savedAccent === "terracotta" || savedAccent === "sage") {
        initialAccent = savedAccent;
      }
    } catch {}
    setTheme(initialTheme);
    setAccent(initialAccent);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ak-theme", theme);
    } catch {}
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (accent === "champagne") {
      document.documentElement.removeAttribute("data-accent");
    } else {
      document.documentElement.setAttribute("data-accent", accent);
    }
    try {
      localStorage.setItem("ak-accent", accent);
    } catch {}
  }, [accent, mounted]);

  useEffect(() => {
    document.documentElement.style.setProperty("--radius-ui", radius);
  }, [radius]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <UIContext.Provider
      value={{
        theme,
        toggleTheme,
        accent,
        setAccent,
        radius,
        setRadius,
        cmdOpen,
        setCmdOpen,
        toastMsg,
        showToast
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside UIProvider");
  return ctx;
}

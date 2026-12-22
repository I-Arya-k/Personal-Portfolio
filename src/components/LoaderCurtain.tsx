"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

export default function LoaderCurtain() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("ak-loaded")) {
      setProgress(100);
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    let current = 0;
    const iv = setInterval(() => {
      current += Math.floor(Math.random() * 10) + 7;
      if (current >= 100) {
        current = 100;
        clearInterval(iv);
        setProgress(100);
        setTimeout(() => {
          setDone(true);
          document.body.style.overflow = "";
          try {
            window.sessionStorage.setItem("ak-loaded", "1");
          } catch {}
        }, 250);
      } else {
        setProgress(current);
      }
    }, 60);

    return () => {
      clearInterval(iv);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div id="ld" className={done ? "done" : ""}>
      <div className="ld-top mono">{PROFILE.name} — Portfolio 2026</div>
      <div className="n">
        <span>{progress}</span>%
      </div>
    </div>
  );
}

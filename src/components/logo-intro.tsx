"use client";

import { useEffect, useState } from "react";
import { AlmostSixLogo } from "@/components/almost-six-logo/AlmostSixLogo";

/**
 * Timing (design judgment):
 * - Props + “happy unbirthday” land together (~2.85s); cup-drop settles ~4.7s
 * - Hold 0.75s on the finished frame, then fade
 * - Fade overlay 0.55s while homepage already begins rising (overlap avoids a blank beat)
 */
const LOGO_MS = 4800;
const PAUSE_MS = 750;
const FADE_MS = 550;
const SESSION_KEY = "msps-logo-intro-done";

type Phase = "playing" | "fading" | "done" | "skip";

export function LogoIntro({ children }: { children: React.ReactNode }) {
  // Start as playing so SSR/first paint shows the overlay (no blank hydration gap).
  const [phase, setPhase] = useState<Phase>("playing");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const forceReplay =
      new URLSearchParams(window.location.search).get("intro") === "1";
    const seen = !forceReplay && sessionStorage.getItem(SESSION_KEY) === "1";

    if (seen || reduced) {
      setPhase("skip");
      return;
    }

    if (forceReplay) {
      sessionStorage.removeItem(SESSION_KEY);
    }

    const fadeAt = window.setTimeout(() => setPhase("fading"), LOGO_MS + PAUSE_MS);
    const doneAt = window.setTimeout(() => {
      setPhase("done");
      sessionStorage.setItem(SESSION_KEY, "1");
    }, LOGO_MS + PAUSE_MS + FADE_MS);

    return () => {
      window.clearTimeout(fadeAt);
      window.clearTimeout(doneAt);
    };
  }, []);

  const showOverlay = phase === "playing" || phase === "fading";
  const homeIn = phase === "fading" || phase === "done" || phase === "skip";

  return (
    <div className="relative min-h-full">
      <div
        className={homeIn ? "home-reveal home-reveal--in" : "home-reveal"}
        aria-hidden={showOverlay && phase === "playing"}
      >
        {children}
      </div>

      {showOverlay ? (
        <div
          className={`logo-intro-overlay${phase === "fading" ? " logo-intro-overlay--out" : ""}`}
          role="status"
          aria-live="polite"
          aria-label="Almost Six 標誌載入中"
        >
          <AlmostSixLogo />
        </div>
      ) : null}
    </div>
  );
}

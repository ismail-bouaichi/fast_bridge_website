import type { CSSProperties, ReactNode } from "react";

/* Hero load animations use CSS keyframes (see globals.css) so they run on first paint,
   even before JavaScript has loaded. */

const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

/** Plays on page load (hero), not on scroll. */
export function Rise({ children, delay: d = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`rise${className ? ` ${className}` : ""}`} style={delay(d)}>
      {children}
    </div>
  );
}

/** One line of the hero headline sliding up out of its mask. */
export function MaskLine({ children, i }: { children: ReactNode; i: number }) {
  return (
    <span className="mask" style={delay(1.15 + i * 0.12)}>
      <span style={delay(0.15 + i * 0.12)}>{children}</span>
    </span>
  );
}

/** The hand-drawn teal circle around "ideas". */
export function IdeaRing() {
  return (
    <svg className="ring" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="ld"
        pathLength={1}
        style={{ ...delay(1), animationDuration: "1.1s" }}
        d="M24 58C18 30 70 10 116 12c48 2 80 18 76 42-4 26-52 40-100 38C44 90 8 78 12 52 15 34 44 18 80 14"
      />
    </svg>
  );
}

"use client";
/**
 * Small Motion building blocks used by the (server-rendered) sections.
 * Text stays in server components; only the animation lives here.
 */
import {
  animate,
  motion,
  stagger,
  useAnimate,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const; // ~ power3.out
const isRTL = () => typeof document !== "undefined" && document.documentElement.dir === "rtl";

type Tag = "div" | "p" | "h2" | "h3" | "span" | "article" | "aside" | "ul" | "li" | "dl" | "figure" | "section";

/** Fade + slide in once when scrolled into view (the old `.up` class). */
export function Reveal({
  as = "div",
  children,
  delay = 0,
  y = 50,
  x = 0,
  rotate = 0,
  scale = 1,
  duration = 0.9,
  amount = 0.15,
  ...rest
}: {
  as?: Tag;
  children?: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  rotate?: number;
  scale?: number;
  duration?: number;
  amount?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}) {
  const M = motion[as] as React.ComponentType<HTMLMotionProps<"div">>;
  return (
    <M
      initial={{ opacity: 0, y, x, rotate, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** Like Reveal, but slides in from the reading-direction start (mirrors for Arabic). */
export function SlideIn({ children, delay = 0, distance = 30, className }: { children: ReactNode; delay?: number; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [scope, run] = useAnimate();
  useEffect(() => {
    if (!scope.current) return;
    scope.current.style.transform = `translateX(${isRTL() ? distance : -distance}px)`;
  }, [scope, distance]);
  useEffect(() => {
    if (inView) run(scope.current, { opacity: 1, x: 0 }, { duration: 0.6, delay, ease: EASE_OUT });
  }, [inView, run, scope, delay]);
  return (
    <div ref={ref} className={className}>
      <div ref={scope} style={{ opacity: 0 }}>
        {children}
      </div>
    </div>
  );
}

/**
 * Draws every stroke marked with `data-d` (and pathLength="1") inside it,
 * one after another, when it scrolls into view.
 */
export function Draw({
  children,
  className,
  delay = 0.15,
  each = 0.12,
  duration = 1,
  amount = 0.3,
  as = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  each?: number;
  duration?: number;
  amount?: number;
  as?: "div" | "span" | "article" | "li";
  style?: CSSProperties;
}) {
  const [scope, run] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount });
  useEffect(() => {
    if (!inView) return;
    const els = scope.current.querySelectorAll("[data-d]");
    if (els.length) run(els, { strokeDashoffset: 0 }, { duration, delay: stagger(each, { startDelay: delay }), ease: "easeInOut" });
  }, [inView, run, scope, delay, each, duration]);
  const T = as;
  return (
    <T ref={scope as unknown as React.Ref<HTMLDivElement & HTMLSpanElement & HTMLLIElement>} className={className} style={style}>
      {children}
    </T>
  );
}


/** Scroll-linked "pen" wipe that reveals an image from the reading-direction start. */
export function Wipe({ children, className, end = "center 45%" }: { children: ReactNode; className?: string; end?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", end as "center center"] });
  const rtl = useRef(false);
  useEffect(() => {
    rtl.current = isRTL();
  }, []);
  // once fully drawn it stays drawn (no un-drawing when scrolling back up)
  const max = useRef(0);
  const clipPath = useTransform(scrollYProgress, (p) => {
    const v = (max.current = Math.max(max.current, p));
    const rest = `${Math.round((1 - v) * 1000) / 10}%`;
    return rtl.current ? `inset(0 0 0 ${rest})` : `inset(0 ${rest} 0 0)`;
  });
  return (
    <motion.div ref={ref} className={className} style={{ clipPath }}>
      {children}
    </motion.div>
  );
}

/** Number that counts up from 0 when it scrolls into view (French grouping: 184 250). */
export function Counter({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    const fmt = (v: number) => Math.round(v).toLocaleString("fr-FR");
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    const c = animate(0, to, { duration, ease: EASE_OUT, onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
  }, [inView, to, duration, reduce]);
  return <span ref={ref}>0</span>;
}

/** Children pop in one after another (bars, badges, nodes...). */
export function PopGroup({
  children,
  className,
  selector,
  from,
  each = 0.08,
  delay = 0,
  duration = 0.5,
  bounce = false,
  id,
  amount = 0.3,
}: {
  children: ReactNode;
  className?: string;
  selector: string;
  from: Record<string, number>;
  each?: number;
  delay?: number;
  duration?: number;
  bounce?: boolean;
  id?: string;
  amount?: number;
}) {
  const [scope, run] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount });
  useEffect(() => {
    const els = scope.current.querySelectorAll<HTMLElement>(selector);
    els.forEach((el) => {
      if (from.opacity !== undefined) el.style.opacity = String(from.opacity);
      const t: string[] = [];
      if (from.scale !== undefined) t.push(`scale(${from.scale})`);
      if (from.scaleY !== undefined) t.push(`scaleY(${from.scaleY})`);
      if (from.y !== undefined) t.push(`translateY(${from.y}px)`);
      if (t.length) el.style.transform = t.join(" ");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!inView) return;
    const to: Record<string, number[]> = {};
    for (const k of Object.keys(from)) to[k] = [from[k], k === "y" ? 0 : 1];
    run(scope.current.querySelectorAll(selector), to, {
      duration,
      delay: stagger(each, { startDelay: delay }),
      ease: bounce ? [0.34, 1.8, 0.64, 1] : EASE_OUT,
    });
  }, [inView, run, scope, selector, from, each, delay, duration, bounce]);
  return (
    <div ref={scope} className={className} id={id}>
      {children}
    </div>
  );
}

/** The process section: the teal span is drawn as you scroll, nodes pop, steps rise. */
export function Proc({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <div className="proc" id="proc" ref={ref}>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 96H1200" stroke="#dcd9cf" strokeWidth={3} fill="none" />
        <motion.path d="M150 96Q300 0 450 96T750 96T1050 96" stroke="#3e9a9c" strokeWidth={4} fill="none" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
        {[150, 450, 750, 1050].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={96}
            r={11}
            fill="#f4f3ee"
            stroke="#0f2539"
            strokeWidth={3}
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : undefined}
            transition={{ duration: 0.5, delay: i * 0.25, ease: [0.34, 1.8, 0.64, 1] }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ))}
      </svg>
      {children}
    </div>
  );
}

/** Plays on page load (hero), not on scroll. */
export function Rise({ children, delay = 0, y = 30, className, duration = 0.8 }: { children: ReactNode; delay?: number; y?: number; className?: string; duration?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration, delay, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

/** One line of the hero headline sliding up out of its mask. */
export function MaskLine({ children, i }: { children: ReactNode; i: number }) {
  return (
    <span className="mask">
      <motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.span>
    </span>
  );
}

/** The hand-drawn teal circle around "ideas". */
export function IdeaRing() {
  return (
    <svg className="ring" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d="M24 58C18 30 70 10 116 12c48 2 80 18 76 42-4 26-52 40-100 38C44 90 8 78 12 52 15 34 44 18 80 14"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 1, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** Endless strip of tech names. */
export function Marquee({ words }: { words: string[] }) {
  const row = words.flatMap((w, i) => [<span key={`w${i}`}>{w}</span>, <i key={`s${i}`}>/</i>]);
  return (
    <div className="mwrap">
      <div className="marq" aria-hidden="true">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 32, ease: "linear", repeat: Infinity }} style={{ animation: "none" }}>
          {row}
          {row.map((el) => ({ ...el, key: `b${el.key}` }))}
        </motion.div>
      </div>
    </div>
  );
}

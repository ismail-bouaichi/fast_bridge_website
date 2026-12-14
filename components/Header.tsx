"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { LANG_LABEL, LANG_NAME, LOCALES } from "@/lib/i18n";

export type NavLabels = {
  home: string;
  sections: string;
  langnav: string;
  cta: string;
  menu: string;
  close: string;
  links: { href: string; label: string }[];
};

/** The hand-sketched circle logo; its two rings draw themselves on load. */
export function Logo({ id = "logo", delay = 0.1 }: { id?: string; delay?: number }) {
  const ring = (d: string, w: number, i: number) => (
    <motion.path
      d={d}
      fill="none"
      stroke="#3e9a9c"
      strokeWidth={w}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.4, delay: delay + i * 0.2, ease: "easeInOut" }}
    />
  );
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" id={id}>
      {ring("M30 4.5C44.6 4 56 15.6 55.6 30.2 55.2 44.7 43.8 55.8 29.6 55.5 15.4 55.2 4.2 43.9 4.5 29.6 4.8 15.6 16 4.9 30 4.5", 1.6, 0)}
      {ring("M31.5 7.2C44 8 53.3 18.4 52.8 30.8 52.2 43.4 41.6 53.1 29 52.6 16.6 52.1 7 41.6 7.4 29 7.8 16.8 18.6 6.6 31.5 7.2", 1, 1)}
      <rect x="17" y="19" width="26" height="17" rx="1.5" fill="none" stroke="#3e9a9c" strokeWidth="2" />
      <path d="M13.5 39h33l-2 3h-29z" fill="none" stroke="#3e9a9c" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20.5 23h7M20.5 26.5h10M20.5 30h5" stroke="#3e9a9c" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M33.5 27.5l-2 2 2 2M37.5 27.5l2 2-2 2M36.2 26.5l-1.4 6" fill="none" stroke="#3e9a9c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Brand({ home, href, logoId }: { home: string; href: string; logoId?: string }) {
  return (
    <a className="brand" href={href} aria-label={home}>
      <Logo id={logoId} />
      <span>
        <b>FAST BRIDGE DIGITAL</b>
        <small>CONNECTING IDEAS TO CODE</small>
      </span>
    </a>
  );
}

function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  return (
    <nav className="lang" aria-label={label}>
      {LOCALES.map((x) => (
        <a key={x} href={`/${x}/`} hrefLang={x} lang={x} title={LANG_NAME[x]} aria-current={x === lang ? "page" : undefined}>
          {LANG_LABEL[x]}
        </a>
      ))}
    </nav>
  );
}

const Burger = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <motion.path d={open ? "M4 4L16 16" : "M2 5L18 5"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" initial={false} animate={{ d: open ? "M4 4L16 16" : "M2 5L18 5" }} />
    <motion.path d="M2 10H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" initial={false} animate={{ opacity: open ? 0 : 1 }} />
    <motion.path d={open ? "M4 16L16 4" : "M2 15L18 15"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" initial={false} animate={{ d: open ? "M4 16L16 4" : "M2 15L18 15" }} />
  </svg>
);

export function Header({ lang, l }: { lang: Locale; l: NavLabels }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const openBtn = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 30));

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
      openBtn.current?.focus();
    };
  }, [open]);

  const top = `/${lang}/#top`;
  // the menu grows out of the burger button: right side in LTR, left side in Arabic
  const at = lang === "ar" ? "40px 36px" : "calc(100% - 40px) 36px";
  return (
    <>
      <header className={`nav${solid ? " solid" : ""}`} id="nav">
        <div className="wrap">
          <Brand home={l.home} href={top} />
          <nav className="links" aria-label={l.sections}>
            {l.links.map((a) => (
              <a key={a.href} href={a.href}>
                {a.label}
              </a>
            ))}
          </nav>
          <LangSwitch lang={lang} label={l.langnav} />
          <a className="btn b1" href="#contact">
            {l.cta}
          </a>
          <button ref={openBtn} className="burger" aria-label={l.menu} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            <Burger open={false} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label={l.menu}
            initial={{ clipPath: `circle(0% at ${at})` }}
            animate={{ clipPath: `circle(150% at ${at})` }}
            exit={{ clipPath: `circle(0% at ${at})` }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="mtop">
              <Brand home={l.home} href={top} logoId="logo-menu" />
              <button ref={closeBtn} className="burger" aria-label={l.close} onClick={() => setOpen(false)}>
                <Burger open />
              </button>
            </div>
            <nav className="mlinks" aria-label={l.sections}>
              {l.links.map((a, i) => (
                <motion.a
                  key={a.href}
                  href={a.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <small>0{i + 1}</small>
                  {a.label}
                </motion.a>
              ))}
            </nav>
            <motion.div className="mfoot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <LangSwitch lang={lang} label={l.langnav} />
              <a className="btn" href="#contact" onClick={() => setOpen(false)}>
                {l.cta}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";
import { motion, useAnimate, useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Idea } from "@/lib/i18n";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Splits highlighted code HTML into typing frames (tags are added whole, text 2 chars at a time). */
function codeFrames(html: string): string[] {
  const parts = html.split(/(<[^>]+>|&[a-z]+;)/).filter(Boolean);
  const frames: string[] = [];
  let out = "";
  let n = 0;
  for (const p of parts) {
    if (p[0] === "<") {
      out += p;
      continue;
    }
    const chars = p[0] === "&" ? [p] : [...p];
    for (const ch of chars) {
      out += ch;
      if (++n % 2 === 0) frames.push(out);
    }
  }
  frames.push(out);
  return frames;
}

// suspension-bridge hangers between the cable and the deck
const HANGERS = Array.from({ length: 19 }, (_, j) => (j + 1) * 20)
  .filter((x) => x % 200 !== 0)
  .map((x) => {
    const t = (x % 200) / 200;
    return { x, y: 60 + 200 * t * (1 - t) };
  });

const draw = (delay: number) => ({
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 1.4, delay, ease: "easeInOut" as const },
});

/** The hero "machine": an idea is typed, crosses the bridge, and turns into code. */
export function Machine({ ideas, ideaLabel, note, shipped, label }: { ideas: Idea[]; ideaLabel: string; note: string; shipped: string; label: string }) {
  const [idea, setIdea] = useState("");
  const [typingIdea, setTypingIdea] = useState(true);
  const [code, setCode] = useState("");
  const [typingCode, setTypingCode] = useState(false);
  const [live, setLive] = useState(false);
  const [file, setFile] = useState(ideas[0]?.f ?? "app.js");
  const [pkt, animatePkt] = useAnimate<SVGCircleElement>();
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box);
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const frames = useMemo(() => ideas.map((it) => codeFrames(it.c)), [ideas]);

  useEffect(() => {
    let stop = false;
    (async () => {
      await sleep(1200);
      for (let k = 0; !stop; k++) {
        while (!visibleRef.current && !stop) await sleep(300); // pause while scrolled away
        const i = k % ideas.length;
        const it = ideas[i];
        setLive(false);
        setCode("");
        setFile(it.f);
        setTypingIdea(true);
        if (pkt.current) pkt.current.setAttribute("cx", "0");
        for (let c = 0; c <= it.i.length && !stop; c++) {
          setIdea(it.i.slice(0, c));
          await sleep(45);
        }
        setTypingIdea(false);
        await sleep(300);
        if (stop) break;
        if (pkt.current) await animatePkt(pkt.current, { cx: [0, 400], r: [9, 13, 9] }, { duration: 1.1, ease: "easeInOut" });
        setTypingCode(true);
        for (const f of frames[i]) {
          if (stop) break;
          setCode(f);
          await sleep(14);
        }
        setTypingCode(false);
        setLive(true);
        await sleep(2600);
      }
    })();
    return () => {
      stop = true;
    };
  }, [ideas, frames, animatePkt, pkt]);

  return (
    <section className="machine" aria-label={label}>
      <div className="wrap" ref={box}>
        <motion.div className="mach" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="idea">
            <span className="lbl">
              <i />
              {ideaLabel}
            </span>
            <q>
              {idea}
              {typingIdea && <span className="caret" />}
            </q>
          </div>
          <div className="br">
            <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <motion.path d="M0 132H400" stroke="#0f2539" strokeWidth={3} fill="none" {...draw(1.1)} />
              <motion.path d="M0 60Q100 160 200 60Q300 160 400 60" stroke="#3e9a9c" strokeWidth={2.5} fill="none" {...draw(1.4)} />
              <g stroke="#0f2539" strokeWidth={3}>
                {[0, 200, 400].map((x, i) => (
                  <motion.path
                    key={x}
                    d={`M${x} 40V170`}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.8, delay: 1 + i * 0.15, ease: [0.34, 1.6, 0.64, 1] }}
                    style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                  />
                ))}
              </g>
              <g stroke="#3e9a9c" strokeWidth={1.4}>
                {HANGERS.map((h, i) => (
                  <motion.path
                    key={h.x}
                    d={`M${h.x} ${h.y}V132`}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.4, delay: 1.6 + i * 0.03 }}
                    style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                  />
                ))}
              </g>
              <circle ref={pkt} r={9} fill="#3e9a9c" cx={0} cy={124} />
            </svg>
          </div>
          <div className="code">
            <div className="bar">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="file">{file}</span>
            </div>
            <pre dangerouslySetInnerHTML={{ __html: code + (typingCode ? '<span class="caret"></span>' : "") }} />
            <motion.span className="live" style={{ transition: "none" }} animate={live ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }} transition={{ duration: 0.3 }}>
              {shipped}
            </motion.span>
          </div>
        </motion.div>
        <p className="mnote">{note}</p>
      </div>
    </section>
  );
}

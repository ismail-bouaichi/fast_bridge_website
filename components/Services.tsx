"use client";
import { AnimatePresence, animate, motion, useInView, useMotionValue, type PanInfo } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Service } from "@/lib/i18n";
import { Draw } from "./fx";
import { drawify } from "@/lib/draw";

function Row({ s, i, active, onActive, rtl }: { s: Service; i: number; active: boolean; onActive: (i: number) => void; rtl: boolean }) {
  const ref = useRef<HTMLElement>(null);
  // "active" while the row crosses the middle of the screen
  const mid = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (mid) onActive(i);
  }, [mid, i, onActive]);
  return (
    <motion.article
      ref={ref}
      className={`svc${active ? " on" : ""}`}
      onPointerEnter={() => onActive(i)}
      initial={{ opacity: 0, x: rtl ? 60 : -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Draw as="span" delay={0.3} each={0.15} duration={0.9} amount={0.6} style={{ display: "block" }}>
        <svg viewBox="0 0 96 96" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawify(s.ic) }} />
      </Draw>
      <div>
        <h3>{s.t}</h3>
        <p>{s.d}</p>
        <div className="tags">
          {s.k.map((k) => (
            <span key={k}>{k}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function Carousel({ svc, rtl, swipe, slide }: { svc: Service[]; rtl: boolean; swipe: string; slide: string }) {
  const [i, setI] = useState(0);
  const vp = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const step = () => (vp.current?.querySelector<HTMLElement>(".svcard")?.offsetWidth ?? 0) + 14;
  const dir = rtl ? 1 : -1;

  useEffect(() => {
    const c = animate(x, dir * i * step(), { type: "spring", stiffness: 260, damping: 32 });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, rtl]);
  useEffect(() => {
    const onResize = () => x.set(dir * i * step());
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  });

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const d = info.offset.x * dir; // positive = towards the next card
    const v = info.velocity.x * dir;
    if (d > 60 || v > 400) setI((n) => Math.min(svc.length - 1, n + 1));
    else if (d < -60 || v < -400) setI((n) => Math.max(0, n - 1));
    else animate(x, dir * i * step(), { type: "spring", stiffness: 260, damping: 32 });
  };

  return (
    <div className="svcar" aria-roledescription="carousel">
      <div className="vp" ref={vp}>
        <motion.div className="track" style={{ x }} drag="x" dragElastic={0.18} dragMomentum={false} onDragEnd={onDragEnd}>
          {svc.map((s, n) => (
            <motion.article
              key={s.t}
              className="svcard"
              aria-roledescription="slide"
              aria-label={`${slide} ${n + 1} / ${svc.length}`}
              aria-hidden={n !== i}
              animate={{ scale: n === i ? 1 : 0.94, opacity: n === i ? 1 : 0.55 }}
              transition={{ duration: 0.35 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" draggable={false} loading="lazy" />
              {/* not an <h3>: the same services are already headings in the desktop list */}
              <p className="svh">{s.t}</p>
              <p>{s.d}</p>
              <div className="tags">
                {s.k.map((k) => (
                  <span key={k}>{k}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <div className="dots">
        {svc.map((s, n) => (
          <button key={s.t} aria-label={s.t} aria-current={n === i ? "true" : undefined} onClick={() => setI(n)} />
        ))}
      </div>
      <p className="swipe">{swipe}</p>
    </div>
  );
}

/** Services: list + sticky preview on desktop, swipeable cards on phones. */
export function Services({ svc, rtl, swipe, slide }: { svc: Service[]; rtl: boolean; swipe: string; slide: string }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="svwrap">
        <div className="svcs">
          {svc.map((s, i) => (
            <Row key={s.t} s={s} i={i} active={i === active} onActive={setActive} rtl={rtl} />
          ))}
        </div>
        <div className="shot" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.figure
              key={active}
              initial={{ opacity: 0, clipPath: rtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0% 0 0%)" }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              transition={{ clipPath: { duration: 0.9, ease: [0.7, 0, 0.2, 1] }, opacity: { duration: 0.35 } }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svc[active].img} alt="" />
              <figcaption>{svc[active].t}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
      <Carousel svc={svc} rtl={rtl} swipe={swipe} slide={slide} />
    </>
  );
}

"use client";
import { animate, useInView, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef } from "react";
import { Wipe } from "./fx";

/**
 * About illustration: the line drawing is wiped in as you scroll, then the bulb
 * lights up (Gemini's "lit" art) and keeps pulsing to the brighter version.
 * Mirrors the FigCraft "Bulb glow" component: Off -> On -> Pulse <-> On.
 */
export function AboutArt({ alt }: { alt: string }) {
  const fig = useRef<HTMLElement>(null);
  const l1 = useRef<HTMLImageElement>(null);
  const l2 = useRef<HTMLImageElement>(null);
  // light up once the drawing is complete (centre of the image above 42% of the viewport)
  const lit = useInView(fig, { once: true, margin: "0px 0px -58% 0px" });
  const onScreen = useInView(fig);
  const pulse = useRef<AnimationPlaybackControls[] | null>(null);

  useEffect(() => {
    if (!lit || !l1.current || !l2.current) return;
    const a = l1.current;
    const b = l2.current;
    const on = animate(a, { opacity: 1 }, { duration: 0.8, delay: 0.2, ease: "easeOut" });
    on.then(() => {
      pulse.current = [
        animate(b, { opacity: [0, 1] }, { duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }),
        animate(a, { opacity: [1, 0.35] }, { duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }),
      ];
    });
    return () => {
      on.stop();
      pulse.current?.forEach((c) => c.stop());
    };
  }, [lit]);

  // pause the pulse while the section is off screen
  useEffect(() => {
    pulse.current?.forEach((c) => (onScreen ? c.play() : c.pause()));
  }, [onScreen]);

  return (
    <figure className="abimg" ref={fig}>
      <Wipe>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="base" src="/img/line-idea.webp" alt={alt} width={1000} height={469} />
      </Wipe>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={l1} className="lit l1" src="/img/line-idea-lit.webp" alt="" aria-hidden="true" width={1000} height={469} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={l2} className="lit l2" src="/img/line-idea-strong.webp" alt="" aria-hidden="true" width={1000} height={469} />
    </figure>
  );
}

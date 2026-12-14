"use client";
import { motion } from "motion/react";
import { useId, useState } from "react";

/** FAQ accordion. Answers stay in the HTML (good for SEO); Motion animates the height. */
export function Faq({ items }: { items: string[][] }) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();
  return (
    <div className="qas">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={q}
            className={`qa${isOpen ? " open" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="qh" aria-expanded={isOpen} aria-controls={`${uid}-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
              <h3>{q}</h3>
              <i aria-hidden="true" />
            </button>
            <motion.div
              id={`${uid}-${i}`}
              className="panel"
              role="region"
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.25 } }}
              style={{ height: 0, opacity: 0 }}
            >
              <p>{a}</p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

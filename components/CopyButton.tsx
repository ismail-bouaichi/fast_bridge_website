"use client";
import { useState } from "react";

export function CopyButton({ value, copy, copied, select }: { value: string; copy: string; copied: string; select: string }) {
  const [label, setLabel] = useState(copy);
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setLabel(copied);
        } catch {
          setLabel(select);
        }
        setTimeout(() => setLabel(copy), 1800);
      }}
    >
      {label}
    </button>
  );
}

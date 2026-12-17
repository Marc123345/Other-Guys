"use client";

import { useEffect, useState } from "react";

// Counts the first number in a string up from zero when the slide appears:
// "$1,500" -> $0 ... $1,500, "20 to 50" -> 0 to 50 ... 20 to 50.
// Shows the final value straight away for reduced-motion users.
export default function Count({ children, duration = 1300, delay = 250 }) {
  const text = String(children);
  const m = text.match(/\d[\d,]*/);
  const target = m ? parseInt(m[0].replace(/,/g, ""), 10) : 0;
  const [v, setV] = useState(m ? 0 : target);

  useEffect(() => {
    if (!m) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf, start;
    const t0 = setTimeout(() => {
      const step = (ts) => {
        start ??= ts;
        const p = Math.min(1, (ts - start) / duration);
        setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(t0); cancelAnimationFrame(raf); };
  }, [target, duration, delay]);

  if (!m) return text;
  const shown = m[0].includes(",") ? v.toLocaleString("en-US") : String(v);
  return <span className="count-up">{text.slice(0, m.index)}{shown}{text.slice(m.index + m[0].length)}</span>;
}

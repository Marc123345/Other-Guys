"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import slides from "./slides";

// Every slide is drawn on a 1600 × 900 canvas and scaled to fit the window,
// so the layout matches the PowerPoint at any screen size.
const W = 1600;
const H = 900;

export default function Deck() {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(0);
  const stageRef = useRef(null);
  const touch = useRef(null);

  const go = useCallback(
    (i) => setIndex(Math.max(0, Math.min(total - 1, i))),
    [total]
  );

  // Open on the slide in the address (#5 = slide 5) and keep the address in step.
  useEffect(() => {
    const read = () => {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (n >= 1 && n <= total) setIndex(n - 1);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [total]);

  useEffect(() => {
    const hash = `#${index + 1}`;
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  }, [index]);

  useEffect(() => {
    const fit = () => {
      const el = stageRef.current;
      if (!el) return;
      setScale(Math.min(el.clientWidth / W, el.clientHeight / H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      // Leave keys alone while someone is typing in an embedded form.
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(index + 1); }
      else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); go(index - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
      else if (e.key === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, go]);

  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    touch.current = null;
  };

  const Slide = slides[index];

  // Feed the pointer position (in 1600 × 900 canvas units) to the slide's
  // spotlight layer, so the light follows the cursor.
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="deck" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="stage" ref={stageRef}>
        <div
          className="canvas"
          style={{ width: W, height: H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
          aria-live="polite"
          onPointerMove={onPointerMove}
        >
          <Slide key={index} n={index + 1} total={total} />
        </div>
      </div>

      <nav className="controls" aria-label="Slide navigation">
        <button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">‹</button>
        <span className="count">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        <button onClick={() => go(index + 1)} disabled={index === total - 1} aria-label="Next slide">›</button>
        <button onClick={toggleFullscreen} aria-label="Full screen" className="fs">⤢</button>
      </nav>
      <div className="progress" style={{ width: `${((index + 1) / total) * 100}%` }} />
    </div>
  );
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}

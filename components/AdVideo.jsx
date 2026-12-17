"use client";

import { useRef, useState } from "react";

// One Facebook-style ad frame with a video that plays in place, with sound.
// Starting one ad pauses the others.
export default function AdVideo({ src, poster, label, text, headline, cta }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    document.querySelectorAll(".fbad video").forEach((v) => { if (v !== ref.current) v.pause(); });
    ref.current.play();
  };

  return (
    <div className="fbad">
      <div className="fbad-head">
        <span className="fbad-avatar" />
        <div><strong>Your Coating Co.</strong><span>Sponsored</span></div>
      </div>
      <p className="fbad-text">{text}</p>
      <div className={`fbad-video ${playing ? "is-playing" : ""}`}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls={playing}
          playsInline
          preload="metadata"
          aria-label={`Video ad: ${label}`}
          onPlay={(e) => { setPlaying(true); e.currentTarget.blur(); }}
          onPause={() => setPlaying(false)}
        />
        {!playing && (
          <button type="button" className="fbad-play" onClick={play} aria-label={`Play video ad: ${label}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
          </button>
        )}
      </div>
      <div className="fbad-link">
        <div><span>YOURCOATINGCO.COM</span><strong>{headline}</strong></div>
        <em>{cta}</em>
      </div>
    </div>
  );
}

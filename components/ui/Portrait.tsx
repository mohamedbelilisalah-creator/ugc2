"use client";

import { useState } from "react";

/**
 * Stylized portrait frame. Always paints a premium gradient "studio" backdrop,
 * then layers a real photo on top when `src` is provided. If the image is
 * missing or fails to load, the gradient placeholder shows through — so the
 * site never looks broken.
 *
 * Drop a real image in /public and pass `src` (e.g. "/bhishika.jpg").
 */
export default function Portrait({
  src,
  alt = "Portrait",
  className = "",
  rounded = "rounded-[2.5rem]",
  position = "object-center",
}: {
  src?: string;
  alt?: string;
  className?: string;
  rounded?: string;
  position?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* gradient studio placeholder (always rendered as the base layer) */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-soft via-lavender-soft to-peach" />
        <div className="absolute inset-0 gradient-mesh opacity-80 mix-blend-soft-light" />
        <svg
          viewBox="0 0 400 520"
          className="absolute bottom-0 left-1/2 h-[88%] w-auto -translate-x-1/2"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden
        >
          <defs>
            <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.35)" />
            </linearGradient>
          </defs>
          <g fill="url(#sil)">
            <circle cx="200" cy="120" r="78" />
            <path d="M70 520c0-95 58-168 130-168s130 73 130 168z" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-white/30" />
      </div>

      {/* real photo, faded in once it loads */}
      {src && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="eager"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${position} transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* inner ring */}
      <div
        className={`pointer-events-none absolute inset-0 ${rounded} ring-1 ring-inset ring-white/40`}
      />
    </div>
  );
}

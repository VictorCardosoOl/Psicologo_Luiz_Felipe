"use client";

import React, { useEffect, useState } from 'react';

// Fallback 1x1 transparent PNG if canvas is unavailable during SSR
const FALLBACK_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

/**
 * Generates a monochromatic 128x128 PNG Base64 film grain texture once on client mount.
 * Never uses <feTurbulence> SVG filters, keeping GPU/CPU overhead near zero.
 */
function createMonochromeGrainPngDataUrl(): string {
  if (typeof document === 'undefined') return FALLBACK_PNG;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return FALLBACK_PNG;

  const imageData = ctx.createImageData(size, size);
  const data = imageData.data;
  // Deterministic PRNG so film grain texture is consistent across frames
  let seed = 181948;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const shade = (seed >>> 24) & 0xff;
    data[i] = shade;
    data[i + 1] = shade;
    data[i + 2] = shade;
    data[i + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL('image/png');
}

const GrainBackground: React.FC = () => {
  const [grainUrl, setGrainUrl] = useState<string>(FALLBACK_PNG);

  useEffect(() => {
    setGrainUrl(createMonochromeGrainPngDataUrl());
  }, []);

  return (
    <>
      {/* Ambient Volumetric Lighting Orbs behind transparent page canvas */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none"
      >
        <div
          className="
            absolute -top-[18vw] -left-[12vw] w-[55vw] h-[55vw] rounded-full
            bg-stone-500 blur-[120px] md:blur-[180px] opacity-[0.045] animate-orb-slow
          "
        />
        <div
          className="
            absolute -bottom-[18vw] -right-[12vw] w-[60vw] h-[60vw] rounded-full
            bg-stone-700 blur-[120px] md:blur-[180px] opacity-[0.05] animate-orb-slower
          "
        />
      </div>

      {/* Low-Cost 128x128 Monochromatic PNG Base64 Film Grain (steps(4) infinite, mix-blend-multiply) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[40] pointer-events-none overflow-hidden select-none"
      >
        <div
          className="absolute -inset-[12%] opacity-[0.045] mix-blend-multiply animate-film-grain"
          style={{
            backgroundImage: `url("${grainUrl}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px',
          }}
        />
      </div>
    </>
  );
};

export default GrainBackground;

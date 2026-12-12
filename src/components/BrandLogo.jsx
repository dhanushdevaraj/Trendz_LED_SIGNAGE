import React from 'react';

/**
 * Custom tReNdZ brand mark preserving exact "tReNdZ" capitalization
 * and echoing the signboard's geometric amber + magenta + glowing white identity.
 */
export default function BrandLogo({ compact = false, tagline }) {
  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
      aria-label="tReNdZ Home"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-400/40 bg-[#0d0d12] shadow-[0_0_18px_rgba(249,115,22,0.35)] transition-transform duration-300 group-hover:scale-105">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-85"
          style={{
            background:
              'conic-gradient(from 210deg at 35% 50%, #06b6d4, #e6007a, #f97316, #fbbf24, #06b6d4)',
          }}
        />
        <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-[#070709]/85 backdrop-blur-sm">
          <span className="font-display text-base font-black tracking-tight text-white led-text-glow">
            tZ
          </span>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl sm:text-2xl font-black tracking-tight text-white led-text-glow">
            tReNdZ
          </span>
          {!compact && (
            <span className="hidden sm:inline-block rounded-full bg-[#e6007a] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_0_12px_rgba(230,0,122,0.6)]">
              LED
            </span>
          )}
        </div>
        {tagline && (
          <span className="text-[11px] font-medium tracking-wide text-amber-300/90 leading-tight">
            {tagline}
          </span>
        )}
      </div>
    </a>
  );
}

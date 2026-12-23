"use client";

import { useEffect, useRef } from "react";

const AD_CLIENT = "ca-pub-5314498336592071";

// Display ad units created in AdSense (19 Dec 2026). Fixed sizes are used
// exactly as issued; "responsive" is the auto/full-width unit.
const UNITS = {
  responsive: {
    slot: "6298794045", // Horizontal_august_2023
    style: { display: "block", width: "100%" } as const,
    minHeight: 100,
    responsive: true,
  },
  rectA: {
    slot: "3776691034", // swedish_ad_3 — 300x250
    style: { display: "inline-block", width: 300, height: 250 } as const,
    minHeight: 250,
    responsive: false,
  },
  rectB: {
    slot: "6248953466", // display ad fixed — 300x250
    style: { display: "inline-block", width: 300, height: 250 } as const,
    minHeight: 250,
    responsive: false,
  },
  banner: {
    slot: "5083211452", // display_fixed_320 — 320x100
    style: { display: "inline-block", width: 320, height: 100 } as const,
    minHeight: 100,
    responsive: false,
  },
  vertical: {
    slot: "7778669703", // vertical_french — 300x600
    style: { display: "inline-block", width: 300, height: 600 } as const,
    minHeight: 600,
    responsive: false,
  },
} as const;

export type AdSlotName = keyof typeof UNITS;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdUnit({ slot }: { slot: AdSlotName }) {
  // TEMPORARILY DISABLED (elora, 22 Dec 2026): all ad units commented out
  // while checking a suspected traffic drop. To re-enable, delete this
  // early return (and uncomment the AdSense script in src/app/layout.tsx).
  void slot;
  return null;

  const insRef = useRef<HTMLModElement>(null);
  const unit = UNITS[slot];

  useEffect(() => {
    // Ads only on the real domain — never on vercel.app preview URLs.
    if (
      window.location.hostname !== "growagardencalcs.com" &&
      window.location.hostname !== "www.growagardencalcs.com"
    )
      return;
    const el = insRef.current;
    if (!el || el.getAttribute("data-adsbygoogle-status")) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blocker or script not loaded yet — leave the reserved space empty.
    }
  }, []);

  return (
    <div className="my-8 flex flex-col items-center" role="complementary" aria-label="Advertisement">
      <span
        className="mb-1 text-[10px] font-semibold uppercase tracking-widest"
        style={{ color: "var(--muted)" }}
      >
        Advertisement
      </span>
      <div
        className="flex w-full items-center justify-center overflow-hidden"
        style={{ minHeight: unit.minHeight }}
      >
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={unit.style}
          data-ad-client={AD_CLIENT}
          data-ad-slot={unit.slot}
          {...(unit.responsive
            ? { "data-ad-format": "auto", "data-full-width-responsive": "true" }
            : {})}
        />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PROJECTS } from "../gl/config";
import { CATEGORY_BY_CARD } from "../lib/thekiso";

const pad = (n) => String(n).padStart(2, "0");

export default function Carousel() {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(0);
  const router = useRouter();

  useEffect(() => {
    let dispose;
    let cancelled = false;
    import("../gl/scene.js").then(({ createCarousel }) => {
      if (cancelled) return;
      try {
        dispose = createCarousel(canvasRef.current, {
          onActiveChange: (index) => setActive(index % PROJECTS.length),
          onCardClick: (index) => router.push(`/work/${CATEGORY_BY_CARD[index % CATEGORY_BY_CARD.length]}`),
        });
      } catch (error) {
        console.warn("Thekiso carousel unavailable:", error);
      }
    });
    return () => { cancelled = true; dispose?.(); };
  }, [router]);

  return (
    <>
      <canvas ref={canvasRef} aria-label="Thekiso Mokhele portfolio. Scroll or drag to explore, click a card to open its category." role="img" className="fixed inset-0 h-full w-full" />
      <div className="hero-fade hero-fade-late pointer-events-none fixed bottom-7 right-6 z-10 flex flex-col items-end gap-2 text-white sm:bottom-10 sm:right-12">
        <span className="text-[10px] uppercase tracking-[.24em] text-white/50">Selected category</span>
        <span className="text-xs tracking-wide">{PROJECTS[active]}</span>
        <span className="font-mono text-[10px] text-white/40">{pad(active + 1)} / {pad(PROJECTS.length)}</span>
      </div>
    </>
  );
}

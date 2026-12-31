import { useEffect, useRef, useState } from "react";

export default function GrowthMindGallery({ label, children, wide = false }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    const update = () => setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction) {
    const el = track.current;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    el.scrollTo({
      left: Math.round(el.scrollLeft / step + direction) * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return (
    <div className="mx-auto max-w-[62.5rem] px-6" role="region" aria-label={label}>
      <div className="mb-4 flex justify-end gap-2">
        {[-1, 1].map(direction => (
          <button key={direction} type="button" aria-label={direction === -1 ? "Previous screens" : "Next screens"}
            disabled={direction === -1 ? edges.start : edges.end} onClick={() => move(direction)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-500/50 text-slate-100 transition hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b6c9a7]">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={direction === -1 ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
            </svg>
          </button>
        ))}
      </div>
      <div ref={track} tabIndex={0} aria-label={label + " scroll area"}
        className={"grid grid-flow-col auto-cols-[72%] gap-4 overflow-x-auto snap-x snap-mandatory pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b6c9a7] sm:auto-cols-[calc((100%_-_1rem)/2)] " +
          (wide ? "lg:auto-cols-[calc((100%_-_2rem)/3)]" : "lg:auto-cols-[calc((100%_-_3rem)/4)]")}>
        {children}
      </div>
    </div>
  );
}

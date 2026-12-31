import { useEffect, useRef, useState } from "react";

const DELAY = 3500;

export default function GrowthMindGallery({ label, children, wide = false, suspended = false }) {
  const track = useRef(null);
  const activity = useRef({ hovered: false, focused: false, touching: false, last: 0, visible: false });
  const [edges, setEdges] = useState({ start: true, end: false });
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = track.current;
    const update = () => setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
    const resize = new ResizeObserver(update);
    const observer = new IntersectionObserver(([entry]) => {
      activity.current.visible = entry.isIntersecting;
      activity.current.last = Date.now();
    }, { threshold: 0.25 });
    resize.observe(el);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (paused || suspended) return;
    const interval = setInterval(() => {
      const a = activity.current;
      const el = track.current;
      if (!a.visible || a.hovered || a.focused || a.touching || document.hidden || Date.now() - a.last < DELAY) return;
      a.last = Date.now();
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
        el.scrollTo({ left: 0, behavior: "auto" });
      } else {
        move(1);
      }
    }, 250);
    return () => clearInterval(interval);
  }, [paused, suspended]);

  function move(direction) {
    const el = track.current;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    activity.current.last = Date.now();
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    el.scrollTo({
      left: Math.round(el.scrollLeft / step + direction) * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  const release = () => {
    activity.current.touching = false;
    activity.current.last = Date.now();
  };

  return (
    <div className="mx-auto max-w-[62.5rem] px-6" role="region" aria-label={label}
      onPointerEnter={e => { if (e.pointerType === "mouse") activity.current.hovered = true; }}
      onPointerLeave={() => { activity.current.hovered = false; release(); }}
      onPointerDown={e => { if (e.pointerType !== "mouse") activity.current.touching = true; }}
      onPointerUp={release} onPointerCancel={release}
      onFocusCapture={() => { activity.current.focused = true; }}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) { activity.current.focused = false; activity.current.last = Date.now(); } }}>
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" aria-label={paused ? "Play carousel" : "Pause carousel"}
          onClick={() => { activity.current.last = Date.now(); setPaused(!paused); }}
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-500/50 text-slate-100 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b6c9a7]">
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {paused ? <path d="m8 5 12 7-12 7Z" /> : <><path d="M9 5v14"/><path d="M15 5v14"/></>}
          </svg>
        </button>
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
      <div ref={track} tabIndex={0} aria-label={label + " scroll area"} onWheel={() => { activity.current.last = Date.now(); }}
        className={"grid grid-flow-col auto-cols-[72%] gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b6c9a7] sm:auto-cols-[calc((100%_-_1rem)/2)] " +
          (wide ? "lg:auto-cols-[calc((100%_-_2rem)/3)]" : "lg:auto-cols-[calc((100%_-_3rem)/4)]")}>
        {children}
      </div>
    </div>
  );
}

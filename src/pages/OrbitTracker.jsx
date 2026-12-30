import { useEffect, useState, useRef } from "react";

const orbitUrl = "https://orbit-neon-tau.vercel.app";

export default function OrbitTracker() {
  const [zoom, setZoom] = useState(true);
  const map = useRef(null);
  useEffect(() => {
    if (location.hash === "#tracker" || new URLSearchParams(location.search).get("demo") === "1") {
      document.getElementById("tracker")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <section id="tracker" aria-labelledby="track-title" className="scroll-mt-24 bg-[#080d16] text-slate-100 px-3 py-6 sm:px-6">
      <div className="mx-auto max-w-[90rem]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="track-title" className="text-xl font-bold">Explore ORBIT</h2>
          <a href={orbitUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-500 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-slate-300 focus-visible:outline focus-visible:outline-2">
            Open full screen <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block align-middle shrink-0"><path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
          </a>
        </div>
        <div className="sticky top-24 z-10 mb-2 flex items-center gap-3 rounded-lg bg-slate-900 p-2 text-sm text-white">
          <button type="button" aria-controls="orbit-map" aria-pressed={zoom} className={"shrink-0 rounded-full px-4 py-3 font-semibold "+(zoom?"bg-blue-700 text-white ring-2 ring-blue-300":"bg-blue-200 text-slate-950")} onClick={()=>setZoom(!zoom)}>
            {zoom ? "Lock controls" : "Enable controls"}
          </button>
          {zoom ? "Lock controls to scroll the page." : "Preview only. All controls are locked."}
        </div>
        <iframe ref={map} id="orbit-map" inert={!zoom}
          src={orbitUrl}
          title="ORBIT interactive satellite monitor"
          className="block w-full rounded-xl border border-slate-700 bg-[#080d16]"
          style={{ outline: zoom ? "2px solid #93c5fd" : undefined, opacity: zoom ? 1 : 0.55, pointerEvents: zoom ? "auto" : "none", height: "clamp(560px, 85svh, 900px)" }}
          sandbox="allow-scripts allow-same-origin"
          allow="fullscreen"
          allowFullScreen
        />
        <p className="mt-3 text-sm text-slate-300">Original ORBIT application · Interactive simulation with ten sample satellites, not live orbital positions.</p>
      </div>
    </section>
  );
}

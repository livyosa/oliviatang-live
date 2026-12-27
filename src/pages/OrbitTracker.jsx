import { useEffect } from "react";

const orbitUrl = "https://orbit-neon-tau.vercel.app";

export default function OrbitTracker() {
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
            Open full screen ↗
          </a>
        </div>
        <iframe
          src={orbitUrl}
          title="ORBIT interactive satellite monitor"
          className="block w-full rounded-xl border border-slate-700 bg-[#080d16]"
          style={{ height: "clamp(560px, 85svh, 900px)" }}
          sandbox="allow-scripts allow-same-origin"
          allow="fullscreen"
          allowFullScreen
        />
        <p className="mt-3 text-sm text-slate-300">Original ORBIT application. Satellite availability depends on its data service; the interface reports when data is unavailable.</p>
      </div>
    </section>
  );
}

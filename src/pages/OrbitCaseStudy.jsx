import { useState } from "react";
import OrbitTracker from "./OrbitTracker";
import CaseHeader from "../components/growthmind/GrowthMindHeader";
import CaseFooter from "../components/growthmind/GrowthMindFooter";

const wrap = "max-w-[62.5rem] mx-auto px-6";
const split = wrap + " grid md:grid-cols-[1fr_1.4fr] gap-6 items-start";
const heading = "font-extrabold text-2xl uppercase tracking-wider";
const band = "py-14";
export default function OrbitCaseStudy() {
  const [step, setStep] = useState(0);
  return (
    <>
      <CaseHeader />
      <main className="portfolio-case text-slate-100">
        <section className="bg-gradient-to-b from-[#17171b] to-[#142c49] pt-24 pb-6 text-center px-6">
          <p className="text-xs font-semibold tracking-widest text-blue-300">PRODUCT DESIGN · DEVELOPMENT</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold">ORBIT</h1>
          <p className="mt-4 text-lg text-slate-200">Designing a satellite tracker that shows how fresh its data is.</p>
          <p className="mt-3 text-sm text-slate-400">Independent prototype · December 2026</p>
        </section>
        <OrbitTracker />
        <section className={band + " bg-[#202024]"}>
          <div className={split}>
            <div>
              <h2 className={heading}>The challenge</h2>
              <p className="mt-5 font-semibold text-blue-300">Product Designer &amp; Developer</p>
              <p className="mt-1 text-sm text-gray-400">Independent prototype · December 2026</p>
            </div>
            <div className="space-y-5 text-gray-300">
              <p className="text-lg leading-relaxed">A satellite can keep moving on a map even when the app has stopped receiving new orbital data. I separated the simulation clock from the last retrieval time so viewers can tell the difference.</p>
              <blockquote className="border-l-4 border-blue-400 pl-5 text-lg italic text-blue-200">When was the data behind this position last updated?</blockquote>
              <p>I designed the workflows and controls, built the interface with AI coding assistance and ran the regression suite.</p>
            </div>
          </div>
        </section>

        <section className={band + " bg-[#19212c]"}>
          <div className={wrap}>
            <h2 className={heading}>Tracking flow</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Locate", "Choose a satellite and keep it selected when switching between the map and globe."],
                ["Follow", "Trace the last 30 minutes in silver and the predicted path in orange."],
                ["Inspect", "Compare the simulation clock with the source timestamp and last successful refresh."],
              ].map(([title, detail], index) => (
                <li key={title}>
                  <button type="button" aria-pressed={step===index} onClick={()=>setStep(index)}
                    className={"h-full w-full rounded-xl border-2 p-5 text-left shadow-sm "+(step===index?"border-blue-300 bg-[#17365a]":"border-transparent bg-[#202024] hover:border-slate-500")}>
                  <span className="text-xs font-bold text-blue-300">STEP {index + 1}{step===index?" · Selected":""}</span><span className="mt-2 block font-semibold">{title}</span>
                  <span className="block text-slate-300">{detail}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-14 bg-[#202024]"><div className={split}><h2 className={heading}>Design direction</h2><p className="leading-relaxed text-slate-300">Keep the selected object, camera range and data freshness visible across map, globe and inspector views. Use consistent controls across desktop and mobile.</p></div></section>
        <section className="py-14 bg-[#19212c]"><div className={split}><h2 className={heading}>Persona</h2><p className="leading-relaxed text-slate-300">Illustrative persona: a space enthusiast exploring satellites and planetary positions who needs clear scale, predictable navigation and transparent data timestamps. This is a design hypothesis, not a validated research participant.</p></div></section>
        <section className="py-16 bg-[#19191d]"><div className={wrap}><p className="text-sm font-semibold text-blue-300">04 / EXPERIENCE MAP</p><h2 className="mt-3 text-3xl font-extrabold">Exploring the solar system</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{[["Discover","Choose a target","Shared object selection"],["Follow","Track its path","Past and predicted paths"],["Inspect","Review telemetry","Visible timestamps and camera range"],["Explore","Change scale","Consistent controls across views"]].map(([phase,task,solution])=><article key={phase} className="rounded-2xl bg-[#202024] p-5 border border-blue-900"><p className="text-xs uppercase font-bold text-blue-300">{phase}</p><h3 className="mt-3 font-bold">{task}</h3><p className="mt-3 text-sm text-slate-400">{solution}</p></article>)}</div></div></section>
        <section className="py-16 bg-[#0d2445] text-white"><div className={wrap}><p className="text-sm font-semibold text-blue-200">05 / DESIGN ITERATIONS</p><h2 className="mt-3 text-3xl font-extrabold">From complexity to clarity</h2><div className="mt-8 grid md:grid-cols-2 gap-5">{[["Ambiguous data freshness","Separate simulation and retrieval timestamps"],["Large changes in scale","Logarithmic zoom and distance presets"],["Crowded mobile scene","Collapsible inspector"],["Switching between objects","Consistent control placement"]].map(([before,after])=><div key={before} className="rounded-2xl bg-white/10 p-6"><p className="text-sm text-blue-200">Design challenge</p><p className="font-semibold">{before}</p><p className="mt-4 text-sm text-blue-200">Design response</p><p className="font-semibold">{after}</p></div>)}</div></div></section>


        <section className={band + " bg-[#19212c]"}>
          <div className={wrap}>
            <h2 className={heading}>Visual system</h2>
            <p className="mt-4 max-w-xl text-gray-300">I used dark panels to keep the planets in focus. Blue marks active controls, while the camera range and source labels stay visible against the scene.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {[["Canvas", "#080D16"], ["Panels", "#131E30"], ["Controls", "#60A5FA"], ["Text", "#E2E8F0"]].map(([label, color]) => (
                <div key={color}>
                  <div className="h-24 rounded-xl ring-1 ring-black/5 mb-3" style={{ backgroundColor: color }} />
                  <p className="font-semibold">{label}</p>
                  <p className="font-mono text-sm text-gray-400">{color}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={band + " bg-[#202024]"}>
          <div className={split}>
            <h2 className={heading}>Architecture</h2>
            <ol className="border-l-2 border-blue-200 pl-7 space-y-9">
              {[
                ["Node", "Cache the last valid records through outages and show their age."],
                ["satellite.js · JPL", "Estimate satellite positions with satellite.js. Label the separate JPL solar system snapshot as approximate."],
                ["React · TypeScript · Vite", "Share one selection across the Leaflet map, Three.js globe and detached inspector."],
              ].map(([label, detail]) => (
                <li key={label} className="relative">
                  <span className="absolute -left-[35px] top-1.5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                  <h3 className="font-bold text-lg mb-1">{label}</h3>
                  <p className="text-gray-300">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={band + " bg-[#19212c]"}>
          <div className={wrap}>
            <h2 id="testing" className={heading + " scroll-mt-24"}>QA results</h2>
            <dl className="grid sm:grid-cols-3 gap-8 my-10">
              {[
                ["38/38", "Chromium checks passed", "19 desktop · 19 mobile"],
                ["62/62", "Node checks passed", "Integrated test run"],
                ["106", "Registered QA cases", "Includes deferred reviews"],
              ].map(([value, label, note]) => (
                <div key={label} className="flex flex-col">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="order-first text-4xl md:text-5xl font-extrabold text-blue-300 mb-3">{value}</dd>
                  <dd className="text-sm text-gray-400 mt-1">{note}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-2xl text-gray-300">These results cover the pictured prototype. Playwright used fixed test data in Chromium. Independent scientific validation, fresh provider checks and visual review of Earth and Mars remain open.</p>
          </div>
        </section>

        <section className={band + " bg-[#19212c]"}>
          <div className={split}>
            <h2 className={heading}>Reflection</h2>
            <div className="space-y-5 text-gray-300 leading-relaxed">
              <h3 className="text-3xl font-bold text-blue-300">37/38 → 38/38</h3>
              <p>Two runs stopped at the same mobile check because Playwright found several elements containing “Last retrieval.” I matched the exact label, kept the visibility check and reran the three related tests before the full suite.</p>
              <p>That failure reinforced a design lesson. The time a simulation shows and the time its data was collected answer different questions. I wanted both to be easy to find.</p>
            </div>
          </div>
        </section>
      </main>
      <CaseFooter />
    </>
  );
}

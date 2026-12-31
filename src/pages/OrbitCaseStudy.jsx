import NextProject from "./NextProject";
import ToolsMethods from "./ToolsMethods";
import BrandSystem from "./BrandSystem";
import OrbitTracker from "./OrbitTracker";
import CaseHeader from "../components/growthmind/GrowthMindHeader";
import CaseFooter from "../components/growthmind/GrowthMindFooter";

const wrap = "max-w-[62.5rem] mx-auto px-6";
const split = wrap + " grid md:grid-cols-[1fr_1.4fr] gap-6 items-start";
const heading = "font-extrabold text-2xl uppercase tracking-wider";
const band = "py-14";
export default function OrbitCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="portfolio-case text-slate-100" style={{fontFamily:"DM Sans, system-ui, sans-serif"}}>
        <section className="bg-gradient-to-b from-[#17171b] to-[#142c49] pt-24 pb-6 text-center px-6">
          <p className="text-xs font-semibold tracking-widest text-blue-300">PRODUCT DESIGN · DEVELOPMENT</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold">ORBIT</h1>
          <p className="mt-4 text-lg text-slate-200">Making orbital positions, predictions and data freshness easier to interpret.</p>
          <p className="mt-3 text-sm text-slate-400">Independent prototype · December 2026</p>
        </section>
<section aria-label="Project overview" className="bg-[#19191d] py-8"><dl className="mx-auto grid max-w-[62.5rem] grid-cols-2 gap-x-6 gap-y-5 px-6 md:grid-cols-4"><div><dt className="text-xs font-semibold uppercase tracking-wider text-blue-300">Role</dt><dd className="mt-2 text-sm font-medium text-slate-100">Product designer &amp; developer</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-blue-300">Scope</dt><dd className="mt-2 text-sm font-medium text-slate-100">Tracking, navigation &amp; data clarity</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-blue-300">Deliverable</dt><dd className="mt-2 text-sm font-medium text-slate-100">Interactive independent prototype</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-blue-300">Validation</dt><dd className="mt-2 text-sm font-medium text-slate-100">Automated regression tests</dd></div></dl></section>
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
              <p>My scope covered product design, interaction design, implementation and regression testing. The prototype explores how to communicate data freshness without interrupting exploration.</p>
            </div>
          </div>
        </section>

        <section className="py-10 bg-[#19191d]" aria-labelledby="orbit-persona">
          <div className={wrap}>
            <h2 id="orbit-persona" className={heading}>Target user</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1.4fr]">
              <div className="rounded-xl border border-blue-400/25 bg-[#202024] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">Illustrative persona</p>
                <h3 className="mt-3 text-xl font-bold">Satellite operations trainee</h3>
                <p className="mt-3 text-sm text-slate-300">Learning to interpret orbital information and compare views without losing context. A proposed audience, not an interviewed operator.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-blue-400/25 p-4"><h3 className="font-semibold text-blue-300">Needs</h3><p className="mt-2 text-sm text-slate-300">Find a satellite, see its path and distinguish modeled time from source-data age.</p></div>
                <div className="rounded-xl border border-blue-400/25 p-4"><h3 className="font-semibold text-blue-300">Risks &amp; constraints</h3><p className="mt-2 text-sm text-slate-300">Moving markers can look current even when the source is old. Selection and scale need to remain understandable.</p></div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-10 bg-[#19212c]" aria-labelledby="orbit-flow">
          <div className={wrap}>
            <h2 id="orbit-flow" className={heading}>Tracking flow</h2>
            <p className="mt-3 text-slate-300">Choose a target, compare its path and check the source before interpreting the position.</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-4">
              {[
                ["Select", "Choose a satellite"],
                ["Follow", "Inspect past and predicted path"],
                ["Compare", "Switch map / globe; retain selection"],
                ["Verify", "Read simulation and data timestamps"],
              ].map(([title, detail], index) => (
                <li key={title} className="relative rounded-xl border border-blue-400/25 bg-[#202024] p-4">
                  <h3 className="font-semibold text-blue-300">{title}</h3><p className="mt-2 text-sm text-slate-300">{detail}</p>
                  {index < 3 && <span aria-hidden="true" className="absolute -bottom-4 left-1/2 z-10 text-blue-300 sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}
                </li>
              ))}
            </ol>
            <div className="mt-4 text-center text-blue-300" aria-hidden="true">↓</div>
            <div className="mx-auto mt-2 max-w-xl rounded-xl border border-blue-400/50 p-3 text-center font-semibold">Is the source current enough for the intended task?</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[#202024] p-4"><h3 className="font-semibold text-blue-300">Yes · Continue exploration</h3><p className="mt-1 text-sm text-slate-300">Use the modeled position with its stated uncertainty.</p></div>
              <div className="rounded-xl bg-[#202024] p-4"><h3 className="font-semibold text-blue-300">No / unsure · Check source</h3><p className="mt-1 text-sm text-slate-300">Treat the display as a simulation, not a verified live position.</p></div>
            </div>
            <p className="mt-3 text-xs text-slate-400">Conceptual decision flow; operational thresholds and scientific accuracy remain unvalidated.</p>
          </div>
        </section>
        <OrbitTracker />
        <ToolsMethods product="orbit"/>
        <section className="py-16 bg-[#0d2445] text-white"><div className={wrap}><p className="text-sm font-semibold text-blue-200">DESIGN ITERATIONS</p><h2 className="mt-3 text-3xl font-extrabold">From complexity to clarity</h2><div className="mt-8 grid md:grid-cols-2 gap-5">{[["Ambiguous data freshness","Separate simulation and retrieval timestamps"],["Large changes in scale","Logarithmic zoom and distance presets"],["Crowded mobile scene","Collapsible inspector"],["Switching between objects","Consistent control placement"]].map(([before,after])=><div key={before} className="rounded-2xl bg-white/10 p-6"><p className="text-sm text-blue-200">Design challenge</p><p className="font-semibold">{before}</p><p className="mt-4 text-sm text-blue-200">Design response</p><p className="font-semibold">{after}</p></div>)}</div></div></section>


        <BrandSystem product="orbit"/>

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
            <p className="max-w-2xl text-gray-300">These results establish regression coverage for the prototype, not evidence of user comprehension or scientific accuracy. Playwright used fixed test data in Chromium. Next, I would observe users identifying stale data and switching views without losing their selected object. Independent scientific validation, fresh provider checks and visual review of Earth and Mars remain open.</p>
          </div>
        </section>

        <section className={band + " bg-[#19212c]"}>
          <div className={split}>
            <h2 className={heading}>Reflection</h2>
            <div className="space-y-5 text-gray-300 leading-relaxed">
              <h3 className="text-3xl font-bold text-blue-300">37/38 → 38/38</h3>
              <p>A mobile regression exposed a duplicate timestamp label in the test selector. I narrowed the locator, preserved the visibility assertion and reran the suite.</p>
              <p>Next usability check: ask a trainee to select a satellite, switch views and explain which timestamp represents the source data. Record task completion and misunderstandings; no user-test outcomes yet.</p>
            </div>
          </div>
        </section>
        <NextProject project="growthmind" />
      </main>
      <CaseFooter />
    </>
  );
}

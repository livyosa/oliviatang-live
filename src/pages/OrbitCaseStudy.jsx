import { useState } from "react";
import CaseHeader from "../components/growthmind/GrowthMindHeader";
import CaseFooter from "../components/growthmind/GrowthMindFooter";

const wrap = "max-w-[62.5rem] mx-auto px-6";
const split = wrap + " grid md:grid-cols-[1fr_1.3fr] gap-8 md:gap-12 items-start";
const heading = "font-extrabold text-2xl tracking-[0.15em] uppercase";
const band = "py-12 md:py-16";
const phone = "bg-[#080d16] rounded-[10%/5%] p-[2.7%] ring-1 ring-slate-500 shadow-2xl";

const views = [
  ["Sun", "c4-after-desktop", "I put the inspector beside the scene so you can rotate the Sun independently of the main camera."],
  ["Earth", "c4-Earth-desktop", "The camera range stays in the upper left as you zoom. The lower left identifies the body you’re tracking."],
  ["Mars", "c4-Mars-desktop", "I kept the controls in the same positions across planets so switching targets doesn’t mean relearning the view."],
];

const phones = [
  ["p3-follow-mobile", "Follow the ISS", 390, 844],
  ["scale-mobile-Orbit", "Orbit at 34,000 km", 390, 844],
  ["scale-small-Limit", "Zoom out to 200 AU", 320, 731],
  ["c4-after-mobile", "Inspect the Sun", 320, 720],
];

function DesktopGallery() {
  const [selected, setSelected] = useState(0);
  const [name, file, caption] = views[selected];
  return (
    <section className={band + " bg-white"}>
      <div className={wrap}>
        <h2 id="screens" className={heading + " scroll-mt-24"}>Desktop views</h2>
        <p className="mt-4 max-w-2xl text-gray-700">I paired a logarithmic zoom slider with distance presets. Enlarged markers keep distant planets visible, and a label distinguishes them from physical sizes.</p>
        <div className="flex flex-wrap gap-3 my-8" role="group" aria-label="Choose a solar system view">
          {views.map(([label], index) => (
            <button key={label} type="button" aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="rounded-full bg-[#eaf3ff] text-[#18457c] px-5 py-2.5 font-semibold hover:bg-blue-100 aria-pressed:bg-[#153967] aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
        <figure aria-live="polite">
          <a href={`/orbit/${file}.png`} className="flex aspect-[1360/890] items-center bg-[#080d16] overflow-hidden rounded-xl shadow-xl">
            <img loading="lazy" className="w-full" src={`/orbit/${file}.png`} alt={`Open full desktop view of ${name}`} />
          </a>
          <figcaption className="mt-8 text-gray-600 max-w-2xl">{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function MobileGallery() {
  return (
    <section className={band + " bg-[#0d2445] text-white"}>
      <div className={wrap}>
        <h2 className={heading}>Mobile screens</h2>
        <p className="mt-4 text-blue-100 max-w-xl">On narrow screens, I grouped the actions under the selector. The inspector collapses to give the scene more room.</p>
      </div>
      <div className="max-w-6xl mx-auto flex gap-7 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pt-12 pb-5">
        {phones.map(([file, label, width, height]) => (
          <figure key={file} className="snap-start shrink-0 w-[min(68vw,16rem)] lg:flex-1">
            <a className={phone + " block overflow-hidden"} href={`/orbit/${file}.png`}>
              <img loading="lazy" className="w-full rounded-[8%/4%]" src={`/orbit/${file}.png`} width={width} height={height} alt={`Open full mobile screen: ${label}`} />
            </a>
            <figcaption className="text-center text-sm text-blue-100 mt-6">{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function OrbitCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="text-[#102949]">
        <section className="bg-gradient-to-b from-[#f1f7ff] to-[#c6defb] pt-24 md:pt-28 pb-12 md:pb-16 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-[0.18em] pl-[0.18em] mb-4">ORBIT</h1>
          <p className="text-lg text-[#28466a]">Designing a satellite tracker that shows how fresh its data is.</p>
          <nav aria-label="ORBIT sections" className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-5 text-sm font-semibold text-[#174e8b] underline underline-offset-4">
            <a href="#screens">Explore screens</a>
            <a href="#testing">QA results</a>
          </nav>
          <div className="relative max-w-3xl mx-auto mt-8 pb-6">
            <div className="w-[89%] bg-[#0a101c] p-[0.95%] rounded-[2.4%/3.8%] ring-1 ring-slate-500 shadow-2xl">
              <img width="1440" height="900" className="rounded-[1.6%/2.6%]" src="/orbit/p3-follow-desktop.png" alt="Desktop console following the ISS with its past and predicted paths across Earth" />
            </div>
            <div className="absolute bottom-0 right-0 w-[23%]">
              <div className={phone}>
                <img width="390" height="844" className="rounded-[8%/4%]" src="/orbit/p3-follow-mobile.png" alt="ISS location and telemetry on mobile" />
              </div>
            </div>
          </div>
        </section>

        <section className={band + " bg-white"}>
          <div className={split}>
            <div>
              <h2 className={heading}>Overview</h2>
              <p className="mt-5 font-semibold text-[#20558d]">Product Designer &amp; Developer</p>
              <p className="mt-1 text-sm text-gray-600">Independent prototype · December 2026</p>
            </div>
            <div className="space-y-5 text-gray-700">
              <p className="text-lg leading-relaxed">A satellite can keep moving on a map even when the app has stopped receiving new orbital data. I separated the simulation clock from the last retrieval time so viewers can tell the difference.</p>
              <blockquote className="border-l-4 border-blue-400 pl-5 text-lg italic text-[#18457c]">When was the data behind this position last updated?</blockquote>
              <p>I designed the workflows and controls, built the interface with AI coding assistance and ran the regression suite.</p>
            </div>
          </div>
        </section>

        <section className={band + " bg-[#d7e9ff]"}>
          <div className={wrap}>
            <h2 className={heading}>Tracking flow</h2>
            <ol className="grid md:grid-cols-3 gap-8 mt-10">
              {[
                ["Locate", "Choose a satellite and keep it selected when switching between the map and globe."],
                ["Follow", "Trace the last 30 minutes in silver and the predicted path in orange."],
                ["Inspect", "Compare the simulation clock with the source timestamp and last successful refresh."],
              ].map(([title, detail], index) => (
                <li key={title} className="border-t border-blue-300 pt-5">
                  <h3 className="text-xl font-bold mb-3"><span className="text-[#245ba4] mr-3">0{index + 1}</span>{title}</h3>
                  <p className="text-slate-700">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <DesktopGallery />
        <MobileGallery />

        <section className={band + " bg-[#eaf3ff]"}>
          <div className={wrap}>
            <h2 className={heading}>Visual system</h2>
            <p className="mt-4 max-w-xl text-gray-700">I used dark panels to keep the planets in focus. Blue marks active controls, while the camera range and source labels stay visible against the scene.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {[["Canvas", "#080D16"], ["Panels", "#131E30"], ["Controls", "#60A5FA"], ["Text", "#E2E8F0"]].map(([label, color]) => (
                <div key={color}>
                  <div className="h-24 rounded-xl ring-1 ring-black/5 mb-3" style={{ backgroundColor: color }} />
                  <p className="font-semibold">{label}</p>
                  <p className="font-mono text-sm text-gray-600">{color}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={band + " bg-white"}>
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
                  <p className="text-gray-700">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={band + " bg-[#eaf3ff]"}>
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
                  <dd className="order-first text-4xl md:text-5xl font-extrabold text-[#1855a0] mb-3">{value}</dd>
                  <dd className="text-sm text-gray-600 mt-1">{note}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-2xl text-gray-700">These results cover the pictured prototype. Playwright used fixed test data in Chromium. Independent scientific validation, fresh provider checks and visual review of Earth and Mars remain open.</p>
          </div>
        </section>

        <section className={band + " bg-[#eaf3ff]"}>
          <div className={split}>
            <h2 className={heading}>Reflection</h2>
            <div className="space-y-5 text-gray-700 leading-relaxed">
              <h3 className="text-3xl font-bold text-[#1855a0]">37/38 → 38/38</h3>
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

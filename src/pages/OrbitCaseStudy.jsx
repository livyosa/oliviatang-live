import { useSearchParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import CaseHeader from "../components/growthmind/GrowthMindHeader";
import CaseFooter from "../components/growthmind/GrowthMindFooter";

const wrap = "max-w-[62.5rem] mx-auto px-6";
const split = wrap + " grid md:grid-cols-[1fr_1.4fr] gap-6 items-start";
const heading = "font-extrabold text-2xl uppercase tracking-wider";
const band = "py-14";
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

function DesktopGallery({ open }) {
  const [selected, setSelected] = useState(0);
  const [name, file, caption] = views[selected];
  return (
    <section className={band + " bg-[#202024]"}>
      <div className={wrap}>
        <h2 id="screens" className={heading + " scroll-mt-24"}>Desktop views</h2>
        <p className="mt-4 max-w-2xl text-gray-300">I paired a logarithmic zoom slider with distance presets. Enlarged markers keep distant planets visible, and a label distinguishes them from physical sizes.</p>
        <div className="flex flex-wrap gap-3 my-8" role="group" aria-label="Choose a solar system view">
          {views.map(([label], index) => (
            <button key={label} type="button" aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="rounded-full bg-[#19212c] text-blue-200 px-5 py-2.5 font-semibold hover:bg-blue-900 aria-pressed:bg-[#153967] aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
        <figure aria-live="polite">
          <button type="button" onClick={() => open(name)} className="flex w-full aspect-[1360/890] items-center bg-[#080d16] overflow-hidden rounded-xl shadow-xl">
            <img loading="lazy" className="w-full" src={`/orbit/${file}.png`} alt={`Explore desktop view of ${name}`} />
          </button>
          <figcaption className="mt-8 text-gray-400 max-w-2xl">{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function MobileGallery({ open }) {
  return (
    <section className={band + " bg-[#0d2445] text-white"}>
      <div className={wrap}>
        <h2 className={heading}>Mobile screens</h2>
        <p className="mt-4 text-blue-100 max-w-xl">On narrow screens, I grouped the actions under the selector. The inspector collapses to give the scene more room.</p>
      </div>
      <div className="max-w-6xl mx-auto flex gap-7 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pt-12 pb-5">
        {phones.map(([file, label, width, height]) => (
          <figure key={file} className="snap-start shrink-0 w-[min(68vw,16rem)] lg:flex-1">
            <button type="button" className={phone + " block overflow-hidden"} onClick={() => open(Object.keys(scenes).find(key => scenes[key].mobile === file))}>
              <img loading="lazy" className="w-full rounded-[8%/4%]" src={`/orbit/${file}.png`} width={width} height={height} alt={`Explore mobile screen: ${label}`} />
            </button>
            <figcaption className="text-center text-sm text-blue-100 mt-6">{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function OrbitCaseStudy() {
  const [params, updateParams] = useSearchParams();
  const [start, setStart] = useState("ISS");
  const demo = params.get("demo") === "1" ? start : null;
  const setDemo = value => {
    if (value !== null) setStart(value);
    const next = new URLSearchParams(params);
    if (value === null) next.delete("demo");
    else next.set("demo", "1");
    updateParams(next, { replace: value === null });
  };
  return (
    <>
      <CaseHeader />
      {demo && <OrbitDemo start={demo} close={() => setDemo(null)} />}
      <main className="text-slate-100">
        <section className="bg-gradient-to-b from-[#17171b] to-[#142c49] pt-28 pb-16 text-center px-6">
          <p className="text-xs font-semibold tracking-widest text-blue-300">PRODUCT DESIGN · DEVELOPMENT</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold">ORBIT</h1>
          <p className="mt-4 text-lg text-slate-200">Designing a satellite tracker that shows how fresh its data is.</p>
          <p className="mt-3 text-sm text-slate-400">Independent prototype · December 2026</p><button type="button" onClick={() => setDemo("ISS")} className="mt-6 rounded-full bg-[#123460] text-white font-semibold px-6 py-3 hover:bg-[#20558d]">Try the demo →</button>
          <nav aria-label="ORBIT sections" className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-5 text-sm font-semibold text-blue-300 underline underline-offset-4">
            <a href="#screens">Explore screens</a>
            <a href="#testing">QA results</a>
          </nav>
          <div className="relative max-w-3xl mx-auto mt-8 pb-6">
            <button type="button" aria-label="Open ISS demo" className="absolute inset-0 z-10 rounded-2xl" onClick={() => setDemo("ISS")}>
            <span aria-hidden="true" className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/95 px-4 py-2 text-sm font-semibold text-white shadow-lg ring-1 ring-white/40">
              <span className="[@media(pointer:fine)]:hidden">Tap to explore</span>
              <span className="hidden [@media(pointer:fine)]:inline">Click to explore</span>
            </span>
            </button>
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
                <li key={title} className="rounded-xl bg-[#202024] p-5 shadow-sm">
                  <span className="text-xs font-bold text-blue-300">STEP {index + 1}</span><h3 className="mt-2 font-semibold">{title}</h3>
                  <p className="text-slate-300">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-14 bg-[#202024]"><div className={split}><h2 className={heading}>Design direction</h2><p className="leading-relaxed text-slate-300">Keep the selected object, camera range and data freshness visible across map, globe and inspector views. Use consistent controls across desktop and mobile.</p></div></section>
        <section className="py-14 bg-[#19212c]"><div className={split}><h2 className={heading}>Persona</h2><p className="leading-relaxed text-slate-300">Illustrative persona: a space enthusiast exploring satellites and planetary positions who needs clear scale, predictable navigation and transparent data timestamps. This is a design hypothesis, not a validated research participant.</p></div></section>
        <section className="py-16 bg-[#19191d]"><div className={wrap}><p className="text-sm font-semibold text-blue-300">04 / EXPERIENCE MAP</p><h2 className="mt-3 text-3xl font-extrabold">Exploring the solar system</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{[["Discover","Choose a target","Shared object selection"],["Follow","Track its path","Past and predicted paths"],["Inspect","Review telemetry","Visible timestamps and camera range"],["Explore","Change scale","Consistent controls across views"]].map(([phase,task,solution])=><article key={phase} className="rounded-2xl bg-[#202024] p-5 border border-blue-900"><p className="text-xs uppercase font-bold text-blue-300">{phase}</p><h3 className="mt-3 font-bold">{task}</h3><p className="mt-3 text-sm text-slate-400">{solution}</p></article>)}</div></div></section>
        <section className="py-16 bg-[#0d2445] text-white"><div className={wrap}><p className="text-sm font-semibold text-blue-200">05 / DESIGN ITERATIONS</p><h2 className="mt-3 text-3xl font-extrabold">From complexity to clarity</h2><div className="mt-8 grid md:grid-cols-2 gap-5">{[["Ambiguous data freshness","Separate simulation and retrieval timestamps"],["Large changes in scale","Logarithmic zoom and distance presets"],["Crowded mobile scene","Collapsible inspector"],["Switching between objects","Consistent control placement"]].map(([before,after])=><div key={before} className="rounded-2xl bg-white/10 p-6"><p className="text-sm text-blue-200">Design challenge</p><p className="font-semibold">{before}</p><p className="mt-4 text-sm text-blue-200">Design response</p><p className="font-semibold">{after}</p></div>)}</div></div></section>
        <DesktopGallery open={setDemo} />
        <MobileGallery open={setDemo} />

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

const scenes = {
  ISS: {
    desktop: "p3-follow-desktop", mobile: "p3-follow-mobile",
    hint: "Select the ISS marker for telemetry or open the Earth view.",
    points: [["Telemetry",50,48,50,46.5],["Earth",42,33,36,35]]
  },
  Earth: {
    desktop: "c4-Earth-desktop", hint: "Select Earth to follow the ISS. Use the minus control to explore scale.",
    points: [["ISS",50,50],["Orbit",96,94]]
  },
  Mars: {
    desktop: "c4-Mars-desktop", hint: "Select the Sun marker or explore the surface.",
    points: [["Sun",22,46],["Surface",56,52]]
  },
  Sun: {
    desktop: "c4-after-desktop", mobile: "c4-after-mobile",
    hint: "Select the Sun for its radius or switch to Earth using the target selector.",
    points: [["Radius",50,47,50,56],["Earth",16,11,50,25]]
  },
  Orbit: {
    mobile: "scale-mobile-Orbit", hint: "Switch between orbital and solar system scales with + and −.",
    points: [["Earth",83,71],["200 AU",95,71]]
  },
  "200 AU": {
    mobile: "scale-small-Limit", hint: "Use + to zoom back in or select the center to inspect the Sun.",
    points: [["Orbit",81,66],["Sun",50,46]]
  }
};
const details = {
  Telemetry: "ISS · Sample altitude 435.7 km. The orange line traces the projected path.",
  Radius: "Solar radius · 695,700 km. The inspector shows the Sun separately from the main view.",
  Surface: "Mars · The dark canyon system crossing the disk is Valles Marineris."
};

function OrbitDemo({ start, close }) {
  const ref = useRef(null);
  const [target, setTarget] = useState(start);
  const [info, setInfo] = useState(null);
  const [tips, setTips] = useState(true);
  const scene = scenes[target];
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-aspect-ratio: 1/1)").matches);
  const portrait = !scene.desktop || (narrow && scene.mobile);
  const file = portrait ? scene.mobile : scene.desktop;
  const select = name => {
    if (details[name]) return setInfo(current => current === name ? null : name);
    setInfo(null);
    setTarget(name);
  };
  useEffect(() => {
    const dialog = ref.current;
    const saved = document.body.style.overflow;
    const media = window.matchMedia("(max-aspect-ratio: 1/1)");
    const update = () => setNarrow(media.matches);
    media.addEventListener("change", update);
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      media.removeEventListener("change", update);
      dialog.close();
      document.body.style.overflow = saved;
    };
  }, []);
  return (
    <dialog ref={ref} onCancel={close} onClick={e => { if (e.target === ref.current) close(); }}
      aria-label="ORBIT demo" className="m-auto w-[min(96vw,64rem)] max-h-[96dvh] rounded-2xl bg-[#091424] text-white backdrop:bg-black/80">
      <div className="p-3 sm:p-5">
        <div className="flex justify-between items-center mb-3">
          <div><strong className="tracking-[0.18em]">ORBIT</strong>
            <p className="text-xs text-blue-200">Sample data · <a className="underline" href={"/orbit/" + file + ".png"} target="_blank" rel="noopener noreferrer">Full image ↗</a></p></div>
          <button type="button" onClick={close} className="border border-slate-500 px-3 py-2 rounded-full text-sm">Close ✕</button>
        </div>
        <div className="flex flex-wrap justify-center gap-1.5 mb-3" aria-label="Choose a view" role="group">
          {Object.keys(scenes).map(name => (
            <button type="button" key={name} onClick={() => select(name)} aria-pressed={target === name}
              className="px-2 sm:px-3 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#192e49] hover:bg-[#28456a] aria-pressed:bg-blue-200 aria-pressed:text-slate-950">{name}</button>
          ))}
        </div>
        <div className="flex justify-center items-center bg-[#060b14] rounded-xl py-2">
          <div className={"relative " + (portrait ? "w-[min(100%,27dvh)]" : "w-[min(100%,91dvh)]")}>
            <img key={file} className="block w-full" src={"/orbit/" + file + ".png"} alt={target + " console preview"} />
            {scene.points.map(([name,x,y,mx,my]) => (
              <button type="button" key={target + name} aria-label={name} title={name} onClick={() => select(name)}
                style={{left:(portrait ? mx ?? x : x) + "%",top:(portrait ? my ?? y : y) + "%"}}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full hover:bg-sky-300/30 focus-visible:ring-2 focus-visible:ring-amber-300">
                {tips && <span className="rounded-full w-6 h-6 ring-2 ring-cyan-300 bg-sky-400/10 shadow-[0_0_12px_#22d3ee]" />}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-3 items-center justify-between mt-3 text-sm text-blue-100">
          <p aria-live="polite">{details[info] || scene.hint}</p>
          <button type="button" onClick={() => setTips(!tips)} className="shrink-0 underline py-2">{tips ? "Hide tips" : "Show tips"}</button>
        </div>
      </div>
    </dialog>
  );
}

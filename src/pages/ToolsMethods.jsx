const icons = {
  Figma: <path d="M12 2H8.7a3.33 3.33 0 0 0 0 6.67H12m0-6.67h3.33a3.33 3.33 0 0 1 0 6.67H12m0-6.67v16.67a3.33 3.33 0 1 1-3.33-3.34H12m0-6.66H8.67a3.33 3.33 0 0 0 0 6.66M12 12a3.33 3.33 0 1 0 6.66 0A3.33 3.33 0 1 0 12 12Z"/>,
  React: <><circle cx="12" cy="12" r="1.3" fill="currentColor"/>{[0,60,120].map(a=><ellipse key={a} cx="12" cy="12" rx="11" ry="4.2" transform={'rotate('+a+' 12 12)'}/>)}</>,
  TypeScript: <><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M6 11h6m-3 0v8m10-7c-2-2-5-1-5 1 0 2 5 2 5 4s-3.5 3-5.5 1"/></>,
  "Tailwind CSS": <path fill="currentColor" stroke="none" d="M12 5q-5 0-6 5c2-2.5 4-2.5 6 0 4 4 10 2 11-4-2.2 2.6-4 2.6-6 1Q15 5 12 5ZM7 12q-5 0-6 5c2-2.5 4-2.5 6 0 4 4 10 2 11-4-2.2 2.6-4 2.6-6 1q-2-2-5-2Z"/>,
  "Three.js": <path d="M2 2l20 5L8 22ZM5 12l7-7.5 3 10Z"/>,
  Leaflet: <path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16"/>,
  "satellite.js": <g transform="rotate(-35 12 12)"><rect x="9" y="7" width="6" height="10" rx="1"/><path d="M9 9H1v6h8m6-6h8v6h-8M5 9v6m14-6v6m-7 2v4"/></g>,
  Lucide: <><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 6-6"/></>,
  ChatGPT: <path d="M3 4h18v13H9l-6 4Zm9 2 1.3 3.2L17 10.5l-3.7 1.3L12 15l-1.3-3.2L7 10.5l3.7-1.3Z"/>,
  Codex: <path d="M3 9a7 7 0 0 1 13-3 6 6 0 0 1 0 12H7A5 5 0 0 1 3 9Zm4 0 3 3-3 3m6 0h4"/>,
  Playwright: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8h20M8 14l3 3 5-6"/></>
};

export default function ToolsMethods({product}) {
  const orbit=product==="orbit";
  const stack=["Figma","React","TypeScript","Tailwind CSS",...(orbit?["Three.js","Leaflet","satellite.js"]:["Lucide"]),"ChatGPT","Codex","Playwright"];
  const methods=orbit?["AI-assisted domain research","Map and globe comparisons","Regression testing"]:["Firsthand practice","Task analysis","Scenario-based testing"];
  return <section aria-label="Tools and methods" style={{background:"var(--pv-panel)",color:"var(--pv-ink)"}}>
    <div className="mx-auto max-w-[62.5rem] px-6 py-7">
      <h2 className="text-sm font-bold uppercase tracking-widest">Tools &amp; methods</h2>
      <ul className="my-5 grid gap-y-5" style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(86px,100%),1fr))"}}>
        {stack.map(name=><li key={name} className="flex flex-col items-center gap-2 text-xs font-semibold">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
          {name}
        </li>)}
      </ul>
      <ul className="flex flex-wrap gap-2" aria-label="Research and testing methods">
        {methods.map(method=><li key={method} className="rounded-full border px-3 py-1 text-xs font-medium" style={{borderColor:"var(--pv-line)"}}>{method}</li>)}
      </ul>
      <details className="mt-5 border-t pt-4" style={{borderColor:"var(--pv-line)"}}>
        <summary className="cursor-pointer font-semibold">{orbit?"Designing beyond my expertise":"Designing from experience"}</summary>
        <p className="mt-3 max-w-2xl leading-relaxed" style={{color:"var(--pv-muted)"}}>{orbit?
          "I used ChatGPT to explore orbital mechanics and understand how a satellite’s estimated position can keep changing even when its source data is old. That distinction shaped the interface. I separated the simulation clock from the data timestamp and checked that the selected satellite stayed in focus across map and globe views.":
          "As a behavior technician, I needed to record events while keeping my attention on the client. I broke a session into tasks and looked for moments when switching screens could interrupt recording. That led me to keep the counter and timer visible even with the safety panel open."}</p>
        <p className="mt-3 max-w-2xl leading-relaxed" style={{color:"var(--pv-muted)"}}>{orbit?
          "I used Codex to help implement the controls and Playwright to check interactions against fixed simulation data.":
          "I used ChatGPT to explore workflow alternatives, Codex to help build the prototype and Playwright to test scenarios such as canceling a signature and reopening the pad."}</p>
      </details>
    </div>
  </section>;
}

import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import GrowthMindHeader from "../components/growthmind/GrowthMindHeader";
import GrowthMindHero from "../components/growthmind/GrowthMindHero";
import GrowthMindOverview from "../components/growthmind/GrowthMindOverview";
import GrowthMindImpact from "../components/growthmind/GrowthMindImpact";
import GrowthMindPersona from "../components/growthmind/GrowthMindPersona";
import GrowthMindFlow from "../components/growthmind/GrowthMindFlow";
import GrowthMindWireframes from "../components/growthmind/GrowthMindWireframes";
import GrowthMindScreens, { GrowthMindDemo } from "../components/growthmind/GrowthMindScreens";
import GrowthMindStyleGuide from "../components/growthmind/GrowthMindStyleGuide";
import GrowthMindReflection from "../components/growthmind/GrowthMindReflection";
import GrowthMindFooter from "../components/growthmind/GrowthMindFooter";

export default function GrowthMindCaseStudy() {
  const [params, updateParams] = useSearchParams();
  const [start, setStart] = useState(2);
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
      <GrowthMindHeader />
      <main className="portfolio-case growthmind-case text-slate-100" style={{fontFamily:"DM Sans, system-ui, sans-serif"}}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" />
      <GrowthMindHero openDemo={setDemo} />
      <section aria-label="Project overview" className="bg-[#19191d] py-8">
        <dl className="mx-auto grid max-w-[62.5rem] grid-cols-2 gap-x-6 gap-y-5 px-6 md:grid-cols-4">
          {[
            ["Role", "UX researcher & UI designer"],
            ["Scope", "Mobile habit tracking"],
            ["Deliverable", "Team design & interactive prototype"],
            ["Research basis", "Independent research & student survey"]
          ].map(([label, value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-wider text-[#b6c9a7]">{label}</dt><dd className="mt-2 text-sm font-medium text-slate-100">{value}</dd></div>)}
        </dl>
      </section>
      <GrowthMindOverview />
      <GrowthMindImpact />

      <GrowthMindPersona />
      <GrowthMindFlow />
      <GrowthMindWireframes />
      <GrowthMindStyleGuide />
      <GrowthMindScreens openDemo={setDemo} />
      {demo !== null && <GrowthMindDemo start={demo} onClose={() => setDemo(null)} />}
      <GrowthMindReflection />
      <section className="bg-[#202024] py-14" aria-labelledby="gm-next-project">
        <div className="mx-auto max-w-[62.5rem] px-6">
          <h2 id="gm-next-project" className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">Next project</h2>
          <Link to="/aba-companion" className="group grid items-center gap-6 overflow-hidden rounded-2xl ring-1 ring-slate-700 bg-[#171419] p-5 md:grid-cols-[1.7fr_1fr] md:p-8">
            <img src="/aba-session.webp" alt="ABA Companion session tracking interface" loading="lazy" className="block w-full h-auto rounded-xl"/>
            <div><h3 className="text-3xl font-extrabold">ABA Companion</h3><p className="mt-2 text-sm text-slate-300">Product design &amp; development</p></div>
          </Link>
        </div>
      </section>
      </main>
      <GrowthMindFooter />
    </>
  );
}

import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import NextProject from "./NextProject";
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
      <GrowthMindWireframes suspended={demo !== null} />
      <GrowthMindStyleGuide />
      <GrowthMindScreens openDemo={setDemo} suspended={demo !== null} />
      {demo !== null && <GrowthMindDemo start={demo} onClose={() => setDemo(null)} />}
      <GrowthMindReflection />
      <NextProject project="aba" />
      </main>
      <GrowthMindFooter />
    </>
  );
}

import { useState } from "react";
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
  const [demo, setDemo] = useState(null);
  return (
    <>
      <GrowthMindHeader />
      <GrowthMindHero openDemo={setDemo} />
      <GrowthMindOverview />
      <GrowthMindImpact />
      <GrowthMindPersona />
      <GrowthMindFlow />
      <GrowthMindWireframes />
      <GrowthMindScreens openDemo={setDemo} />
      {demo !== null && <GrowthMindDemo start={demo} onClose={() => setDemo(null)} />}
      <GrowthMindStyleGuide />
      <GrowthMindReflection />
      <GrowthMindFooter />
    </>
  );
}

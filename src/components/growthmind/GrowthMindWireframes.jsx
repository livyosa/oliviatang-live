import GrowthMindGallery from "./GrowthMindGallery";

import signIn from "../../assets/images/wireframes/wireframe-sign-in.png";
import focusTimer from "../../assets/images/wireframes/wireframe-focus-timer.png";
import habitBenefitsHour from "../../assets/images/wireframes/wireframe-habit-benefits-hour.png";
import habitBenefitsMonth from "../../assets/images/wireframes/wireframe-habit-benefits-month.png";
import weeklyProgress from "../../assets/images/wireframes/wireframe-weekly-progress.png";
import progressChart from "../../assets/images/wireframes/wireframe-progress-chart.png";

const wireframes = [
  { src: signIn, title: "Welcome / Sign In" },
  { src: habitBenefitsHour, title: "Habit Benefits · Short Term" },
  { src: habitBenefitsMonth, title: "Habit Benefits · Long Term" },
  { src: focusTimer, title: "Focus Timer" },
  { src: weeklyProgress, title: "Weekly Progress" },
  { src: progressChart, title: "Progress Chart" },
];

function WireframeCard({ wireframe }) {
  return (
    <article className="min-w-0 snap-start">
      <a className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b6c9a7]" href={wireframe.src} target="_blank" rel="noopener noreferrer" aria-label={"View full size: " + wireframe.title}>
        <img loading="lazy" className="block mx-auto h-auto w-full max-w-[254px] object-contain"
          src={wireframe.src} alt={`${wireframe.title} mid-fidelity wireframe`} />
      </a>
      <p className="mt-3 text-sm text-center text-slate-300">{wireframe.title}</p>
    </article>
  );
}

export default function GrowthMindWireframes({ suspended }) {

  return (
    <section className="bg-[#202024] py-14 md:py-16 overflow-hidden">
      <div className="max-w-[62.5rem] mx-auto px-6 mb-8">
        <h2
          className="font-extrabold text-2xl uppercase tracking-wider text-slate-100 mb-3"
        >
          MID FIDELITY
        </h2>

        <p className="text-slate-300 max-w-2xl">
          These wireframes established hierarchy, navigation, and core interactions before
          the visual system was applied. Screens advance automatically; pause, swipe or use the arrows to explore. Select a screen to inspect it full size.
        </p>
      </div>

      <GrowthMindGallery label="GrowthMind mid-fidelity wireframes" wide suspended={suspended}>
        {wireframes.map(wireframe => <WireframeCard key={wireframe.title} wireframe={wireframe} />)}
      </GrowthMindGallery>
    </section>
  );
}

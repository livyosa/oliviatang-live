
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
      <div className="rounded-xl bg-[#17171b] border border-[#495647] p-3">
        <a href={wireframe.src} target="_blank" rel="noopener noreferrer" aria-label={"View full size: " + wireframe.title}>
        <img loading="lazy" className="block h-auto w-full object-contain"
          src={wireframe.src}
          alt={`${wireframe.title} mid-fidelity wireframe`}
        />
        </a>
      </div>
      <p className="mt-3 text-sm text-center text-slate-300">{wireframe.title}</p>
    </article>
  );
}

export default function GrowthMindWireframes() {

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
          the visual system was applied. Swipe through the gallery on mobile or select a screen to inspect it full size.
        </p>
      </div>

      <div
        className="mx-auto max-w-[62.5rem] px-6"
        aria-label="GrowthMind mid-fidelity wireframes"
      >
        <div className="grid grid-flow-col auto-cols-[minmax(150px,70%)] gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:grid-flow-row md:grid-cols-3 md:overflow-visible">
          {wireframes.map((wireframe) => (
            <WireframeCard
              key={wireframe.title}
              wireframe={wireframe}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

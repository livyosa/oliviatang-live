import { Link } from "react-router-dom";

export default function GrowthMindReflection() {
  return (
    <section className="bg-[#19191d] py-14 md:py-16">
      <div className="max-w-[62.5rem] mx-auto px-6 grid md:grid-cols-[1fr_1.4fr] gap-6 md:gap-10 items-start">
        <h2
          className="font-extrabold text-2xl uppercase tracking-wider text-slate-100"
        >
          REFLECTION
        </h2>

        <div

          className="space-y-5 text-slate-300 leading-relaxed"
        >
          <p>
            Working across a four-person team surfaced a real process gap: without a shared
            task tracker, screens drifted apart — multiple contributors designed competing
            versions of the same "home" screen, each with slightly different iconography
            and layout. If I could go back, I'd bring in Jira early to assign ownership and
            keep the design system consistent from the start.
          </p>
          <p>
            For this case study, I chose one coherent path through the screens we did
            produce rather than showing every variant — a better reflection of the product
            than the raw output of an uncoordinated team.
          </p>
          <p>
            That gap became a lesson I now apply on my own: define the token set (color,
            type, iconography) before handing off screens, not after.
          </p>

          <Link
            to="/"
            className="inline-block mt-4 font-semibold text-[#b6c9a7] hover:text-[#b6c9a7] transition-colors"
          >
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}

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
          <p>A four-person team produced competing versions of the home screen. I learned to set shared component tokens and assign screen ownership before handoff; I would use a task tracker earlier next time.</p>
          <p>The case study presents a coherent path through the team's work. Next, test whether students can create a habit, finish a focus session and interpret their progress. Record task completion and friction; usability outcomes have not yet been measured.</p>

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

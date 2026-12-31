
export default function GrowthMindOverview() {
  return (
    <section className="bg-[#202024] py-14 md:py-16">
      <div className="max-w-[62.5rem] mx-auto px-6 grid md:grid-cols-[1fr_1.3fr] gap-6 md:gap-10 items-start">
        <h2
          className="font-extrabold text-2xl uppercase tracking-wider text-slate-100"
        >
          OVERVIEW
        </h2>

        <div
        >
          <p className="text-slate-300 leading-relaxed mb-4">
            GrowthMind is a mobile habit-tracking app that turns every completed habit into
            growth for a digital plant, giving progress a visual, tangible form instead of
            a checklist. The idea: the same way compounding builds up money over time,
            small daily habits compound into meaningful change.
          </p>

          <p className="text-slate-300 leading-relaxed mb-4">Challenge: students balancing study and personal routines need a clearer way to see progress without relying on checklists alone. The team pivoted from education to habit tracking.</p>
          <p className="text-sm text-slate-400 mb-6">
            A team project with Joshua, Kyle, and Zaira — 2025. I led user research, persona development and UI design across the flow. The final screens reflect a collaborative team design; this case study presents a cohesive selected path.
          </p>

          <blockquote className="border-l-4 border-[#7c9473] pl-5 py-1 text-slate-300 italic">
            "Habits are the compound interest of self-improvement."
            <span className="block not-italic text-sm text-slate-400 mt-1">
              — James Clear, Atomic Habits
            </span>
          </blockquote>

          <div className="flex flex-wrap gap-2 mt-8">
            {["UX Research", "Persona Development", "Wireframing", "UI Design", "Figma"].map(
              (tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium tracking-wide text-[#b6c9a7] bg-[#30392b] px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

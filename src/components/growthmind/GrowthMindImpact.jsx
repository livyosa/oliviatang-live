
const stats = [
  { value: ">90%", label: "Said habit tracking helps", decision: "Daily planner and habit list" },
  { value: ">85%", label: "Said visual progress supports consistency", decision: "Focus timer and progress views" },
  { value: ">89%", label: "Wanted visible progress beyond a checklist", decision: "Plant growth metaphor" },
  { value: ">90%", label: "Said accountability helps habits stick", decision: "Reflection check-in" },
];

export default function GrowthMindImpact() {
  return (
    <section className="bg-[#25291f] py-14 md:py-16">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <h2
          className="font-extrabold text-2xl uppercase tracking-wider text-slate-100 mb-3"
        >
          RESEARCH
        </h2>
        <p className="text-slate-300 max-w-xl mb-8">
          Independent research and a short survey of college students shaped what the app
          needed to prioritize. These are survey figures carried forward from the project; the respondent count and raw responses are not available in this case study.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label} className="min-w-0 rounded-2xl border border-[#495647] bg-[#19191d] p-4 md:p-5"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-[#b6c9a7] mb-2">
                {stat.value}
              </div>
              <p className="text-sm text-slate-300 leading-snug">{stat.label}</p><p className="mt-3 border-t border-slate-500/30 pt-2 text-xs font-semibold text-[#b6c9a7]">Design response: {stat.decision}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-400">Directional research, not a measured improvement or a representative population estimate.</p>
      </div>
    </section>
  );
}

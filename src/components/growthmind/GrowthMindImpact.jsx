
const stats = [
  { value: ">90%", label: "College students who said habit tracking helps them" },
  { value: ">85%", label: "Said visual progress keeps them working or studying consistently" },
  { value: ">89%", label: "Wanted to see visual progress, not just a checklist" },
  { value: ">90%", label: "Said accountability was key to sticking with a habit" },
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
          needed to prioritize before any screens were designed.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label} className="min-w-0 rounded-2xl border border-[#495647] bg-[#19191d] p-4 md:p-5"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-[#b6c9a7] mb-2">
                {stat.value}
              </div>
              <p className="text-sm text-slate-300 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

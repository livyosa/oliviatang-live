import flow from "../../assets/images/growthmind-flow.png";

export default function GrowthMindFlow() {
  return (
    <section className="bg-[#25291f] py-14 md:py-16">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <h2
          className="font-extrabold text-2xl uppercase tracking-wider text-slate-100 mb-3"
        >
          USER FLOW
        </h2>

        <p className="text-slate-300 max-w-2xl mb-10">
          Mapping every path — planting a habit, logging progress, running a focus
          session — before any screens were drawn kept the feature set from sprawling.
        </p>

        <figure
          className="overflow-hidden rounded-2xl border border-[#495647] bg-[#19191d] p-3"
        >
          <a href={flow} target="_blank" rel="noopener noreferrer" aria-label="Open full-size GrowthMind user flow diagram">
          <img
            src={flow}
            alt="GrowthMind user flow diagram"
            className="block w-full h-auto"
          />
          </a>
          <figcaption className="mt-3 text-sm text-slate-300">Select the diagram to view it full size.</figcaption>
        </figure>
      </div>
    </section>
  );
}

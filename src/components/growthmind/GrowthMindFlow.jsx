import flow from "../../assets/images/growthmind-flow.png";

const paths = [
  { title: "Plant a habit", steps: ["Select a plant", "Define what, when and why", "Save habit"] },
  { title: "Track a habit", steps: ["Choose existing habit", "Log completion and note", "Grow plant"] },
  { title: "Review history", steps: ["Open calendar", "Review habit repetitions", "View a specific day"] },
  { title: "Focus", steps: ["Set timer", "Run, finish or leave session", "Review session summary"] },
  { title: "Plan the day", steps: ["Open time schedule", "Create or reorder tasks", "Review updated plan"] },
];

function Arrow() {
  return <span aria-hidden="true" className="block text-center text-xl leading-6 text-[#b6c9a7]">↓</span>;
}

function Node({ children, primary = false }) {
  return <div className={"rounded-lg border px-3 py-2.5 text-center text-sm font-medium leading-snug " +
    (primary ? "border-[#8fa77b] bg-[#30392b] text-[#e0ebd9]" : "border-slate-500/40 bg-[#191e2a] text-slate-100")}>{children}</div>;
}

export default function GrowthMindFlow() {
  return (
    <section className="bg-[#25291f] py-14 md:py-16" aria-labelledby="growthmind-flow-title">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <h2 id="growthmind-flow-title" className="font-extrabold text-2xl uppercase tracking-wider text-slate-100 mb-3">
          User flow
        </h2>
        <p className="text-slate-300 max-w-2xl mb-8">
          The app starts with account access, then branches into five core tasks from the home screen.
          The major paths return to the home screen for continued habit tracking.
        </p>

        <figure aria-label="GrowthMind user flow diagram" className="rounded-2xl border border-slate-500/40 bg-[#141927] px-4 py-6 sm:p-8">
          <div className="mx-auto max-w-[26rem]">
            <div className="mx-auto max-w-[13rem]"><Node>Open app</Node></div>
            <Arrow />
            <div className="mx-auto max-w-[13rem]"><Node primary>Have an account?</Node></div>
            <div aria-hidden="true" className="mx-auto h-4 w-px bg-[#819175]" />
            <div aria-hidden="true" className="mx-auto h-3 w-1/2 border-x border-t border-[#819175] rounded-t-md" />
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <div>
                <p className="mb-2 text-center text-xs font-semibold text-[#b6c9a7]">No</p>
                <Node>Create account</Node>
              </div>
              <div>
                <p className="mb-2 text-center text-xs font-semibold text-[#b6c9a7]">Yes</p>
                <Node>Sign in</Node>
              </div>
            </div>
            <div aria-hidden="true" className="mx-auto h-4 w-1/2 border-x border-b border-[#819175] rounded-b-md" />
            <Arrow />
            <div className="mx-auto max-w-[13rem]"><Node primary>Home · Garden overview</Node></div>
          </div>

          <div aria-hidden="true" className="mx-auto h-5 w-px bg-[#819175]" />
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#b6c9a7]">Choose a task</p>
          <div aria-hidden="true" className="mx-auto h-4 w-px bg-[#819175] hidden lg:block" />
          <div aria-hidden="true" className="mx-auto hidden h-px w-[calc(80%_+_0.6rem)] bg-[#819175] lg:block" />
          <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5">
            {paths.map(({ title, steps }) => (
              <li key={title} className="min-w-0 flex flex-col">
                <div aria-hidden="true" className="hidden mx-auto h-4 w-px bg-[#819175] lg:block" />
                <div className="flex h-full flex-col rounded-xl border border-slate-500/40 bg-[#101520] p-2.5">
                  <h3 className="flex min-h-11 items-center justify-center rounded-lg bg-[#30392b] px-2 py-2 text-center text-sm font-semibold text-[#e0ebd9]">{title}</h3>
                  <ol className="flex flex-1 flex-col">
                    {steps.map(step => <li key={step} className="flex flex-1 items-center gap-2 py-1 lg:flex-col lg:items-stretch lg:gap-0 lg:py-0"><Arrow /><div className="flex flex-1 items-center rounded-md bg-[#191e2a] px-2 py-1.5 text-sm leading-snug text-slate-100 lg:justify-center lg:py-2.5 lg:text-center">{step}</div></li>)}
                  </ol>
                </div>
              </li>
            ))}
          </ol>
          <div aria-hidden="true" className="mx-auto h-3 w-[calc(80%_+_0.6rem)] border-x border-b border-[#819175] rounded-b-md hidden lg:block" />
          <Arrow />
          <div className="mx-auto max-w-[13rem]"><Node primary>Return to home</Node></div>
          <figcaption className="mt-6 text-center text-xs text-slate-400">Simplified from the original planning diagram. <a href={flow} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-slate-100">View original flow</a></figcaption>
        </figure>
      </div>
    </section>
  );
}

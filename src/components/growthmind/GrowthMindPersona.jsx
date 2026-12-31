import hanaPortrait from "../../assets/images/hana-song-persona.webp";

export default function GrowthMindPersona() {
  return (
    <>
      <section className="bg-[#202024] py-14">
        <div className="max-w-[62.5rem] mx-auto px-6 grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-2xl font-extrabold uppercase tracking-wider">Goal</h2>
          <p className="text-slate-300 leading-relaxed">Empower users to grow into their best selves by fostering habits with kindness, accountability, and visual progress — using a system inspired by growth and nature instead of guilt-driven streak counters.</p>
        </div>
      </section>
      <section id="persona" className="bg-[#19191d] py-14">
        <div className="max-w-[62.5rem] mx-auto px-6">
          <h2 className="text-2xl font-extrabold uppercase tracking-wider">Persona</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.5fr]">
            <div className="rounded-2xl border border-[#495647] bg-[#202024] p-6">
              <figure>
                <img loading="lazy" src={hanaPortrait} alt="Illustrative portrait of fictional student persona Hana Song" className="block w-full aspect-[4/3] rounded-xl object-cover object-[center_38%]" />
                <figcaption className="mt-2 text-xs text-slate-400">AI-generated persona illustration</figcaption>
              </figure>
              <h3 className="mt-4 text-3xl font-bold">Hana Song</h3>
              <p className="mt-3 text-slate-300">College student balancing school, swim team, and gaming</p>
            </div>
            <div className="grid gap-4">
              <article className="rounded-2xl border border-[#495647] bg-[#202024] p-5">
                <h3 className="font-bold text-[#b6c9a7]">Pain points</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  <li>Struggles with ADHD, poor time management, and motivation</li>
                  <li>Feels pressured to succeed and often compares herself to others</li>
                </ul>
              </article>
              <article className="rounded-2xl border border-[#495647] bg-[#202024] p-5">
                <h3 className="font-bold text-[#b6c9a7]">Goals</h3>
                <p className="mt-3 text-sm text-slate-300">Aims to improve sleep habits and make time for guitar practice</p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

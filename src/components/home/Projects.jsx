import { AbaPreview } from "../../pages/AbaCaseStudy";
import { Link } from "react-router-dom";
import planner from "../../assets/images/screens/daily-planner.png";
import focus from "../../assets/images/screens/focus-timer.png";
import progress from "../../assets/images/screens/weekly-progress.png";

function ProjectCard({ to, title, description, background, children }) {
  return (
    <article className="relative">
      <Link
        to={to}
        className="group block overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(15,23,42,0.06)] ring-1 ring-black/5 transition-shadow hover:shadow-xl focus-visible:shadow-xl"
      >
        <div className={`relative aspect-[4/3] overflow-hidden ${background}`}>
          <div className="flex h-full pt-7 items-center justify-center gap-[3%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035]">
            {children}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 px-5 py-5 sm:px-6">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          </div>
          <span className="sr-only">View case study</span>
          <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-200 text-gray-800 transition-colors group-hover:bg-gray-800 group-hover:text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 19 19 5M6 5h13v13" />
            </svg>
          </span>
        </div>
      </Link>
      <Link to={to === "/aba-companion" ? to + "#demo" : to + "?demo=1"} aria-label={"Try " + title + " demo"}
        className="absolute top-0 left-1/2 -translate-x-1/2 py-2 group rounded-full focus-visible:outline-offset-2">
        <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-md ring-1 ring-black/10 group-hover:bg-slate-900 group-hover:text-white">
          <svg aria-hidden="true" width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M1 1 9 6 1 11Z" /></svg>
          Interactive demo
        </span>
      </Link>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects-section" className="pt-14 pb-16 bg-[#fafafa]">
      <div className="max-w-[62.5rem] mx-auto px-6 text-left">
        <h2 className="font-extrabold text-2xl tracking-[0.15em] mb-8 text-gray-800">
          PROJECTS
        </h2>
        <div className="grid gap-7 md:grid-cols-2">
          <ProjectCard
            to="/orbit"
            title="ORBIT"
            description="Satellite tracking · Design, code & QA"
            background="bg-gradient-to-br from-[#294c76] via-[#142c4d] to-[#080e1a]"
          >
            <div className="relative w-[81%] pb-[4%]">
              <img src="/orbit/p3-follow-desktop.png" width="1440" height="900" alt="" className="w-[91%] rounded-lg shadow-2xl ring-1 ring-white/20" />
              <img src="/orbit/p3-follow-mobile.png" width="390" height="844" alt="" className="absolute bottom-0 right-0 w-[21%] rounded-[10%/5%] shadow-xl ring-2 ring-slate-500" />
            </div>
          </ProjectCard>
          <ProjectCard
            to="/aba-companion"
            title="ABA Companion"
            description="Behavior technician workflow · UX/UI & development"
            background="bg-gradient-to-br from-[#faf7f2] via-[#ead9eb] to-[#c58ab7]"
          >
            <div className="w-[70%] max-w-xs"><AbaPreview /></div>
          </ProjectCard>
          <ProjectCard
            to="/growthmind"
            title="GrowthMind"
            description="Habit tracking app"
            background="bg-gradient-to-br from-[#eff1cc] via-[#c2d09a] to-[#849e6a]"
          >
            <div className="flex w-[81%] items-center justify-center gap-[3%]">
              <img src={focus} width="319" height="649" alt="" className="w-[26%] drop-shadow-lg" />
              <img src={planner} width="318" height="655" alt="" className="w-[31%] drop-shadow-xl" />
              <img src={progress} width="320" height="643" alt="" className="w-[26%] drop-shadow-lg" />
            </div>
          </ProjectCard>
        </div>
      </div>
    </section>
  );
}

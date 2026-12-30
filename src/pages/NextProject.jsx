import { Link } from "react-router-dom";
import growthmindImage from "../assets/images/growthmind-phones.png";

const projects = {
  orbit: {
    to: "/orbit",
    title: "ORBIT",
    surface: "#202C40",
    description: "Satellite tracking · Product design & development",
    image: "/orbit/p3-follow-desktop.png",
    alt: "ORBIT satellite tracking interface",
  },
  aba: {
    to: "/aba-companion",
    title: "ABA Companion",
    surface: "#302530",
    description: "Session tracking · Product design & development",
    image: "/aba-session.webp",
    alt: "ABA Companion session tracking interface",
  },
  growthmind: {
    to: "/growthmind",
    title: "GrowthMind",
    surface: "#263027",
    description: "Habit tracking · UX research & product design",
    image: growthmindImage,
    alt: "GrowthMind mobile app screens",
  },
};

export default function NextProject({ project }) {
  const { to, title, description, image, alt, surface } = projects[project];
  return (
    <section className="py-14 bg-[#202024]" aria-labelledby="next-project-title" style={{fontFamily:"DM Sans, system-ui, sans-serif"}}>
      <div className="max-w-[62.5rem] mx-auto px-6">
        <h2 id="next-project-title" className="mb-5 text-sm font-semibold uppercase tracking-widest text-slate-400">Next project</h2>
        <Link to={to} style={{backgroundColor: surface}} className="group grid items-center gap-6 overflow-hidden rounded-2xl ring-1 ring-slate-700 p-5 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
          <div className="flex aspect-[8/5] min-w-0 items-center justify-center">
            <img src={image} alt={alt} loading="lazy" className={"block h-auto w-auto max-h-full max-w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" + (project === "growthmind" ? "" : " rounded-lg border border-slate-500/50 shadow-lg")}/>
          </div>
          <div className="flex min-w-0 items-center justify-between gap-5">
            <div className="min-w-0">
              <h3 className="text-3xl font-extrabold break-words">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{description}</p>
            </div>
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-500 text-xl transition-colors group-hover:bg-slate-200 group-hover:text-slate-900">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block align-middle shrink-0"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

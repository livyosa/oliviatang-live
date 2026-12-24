import { motion } from "framer-motion";

const roles = [
  {
    title: "QA & Usability Intern",
    organization: "ODK Media · Irvine, CA",
    dates: "Nov 2026 – Present",
    summary: "Test navigation, ads, and video playback across Roku, Samsung, LG, and VIZIO TVs. Write test cases and track issues in Jira.",
    skills: ["Connected TV", "Usability", "Playback Testing", "Jira"],
  },
  {
    title: "Game Playtester",
    organization: "Riot Games playtest",
    dates: "Aug 2025",
  },
  {
    title: "QA Analyst Intern",
    organization: "FYI.me · Los Angeles, CA",
    dates: "Nov 2023 – Jan 2024",
    summary: "Tested iOS and Android apps for usability and functional issues. Documented steps to reproduce bugs in Jira and worked with designers and developers to verify fixes.",
    skills: ["Mobile QA", "iOS", "Android", "Jira"],
  },
];

export default function Experience() {
  return (
    <section id="experience-section" className="py-20 bg-white">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <motion.h2 className="font-extrabold text-xl sm:text-2xl tracking-[0.12em] mb-8 text-gray-800" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          TECH EXPERIENCE
        </motion.h2>
        <div className="grid gap-5 md:grid-cols-2 md:gap-7">
          {roles.map(({ title, organization, dates, summary, skills }) => (
            <article key={organization} className="min-w-0 rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm md:last:odd:col-span-2">
              <div className="flex flex-col gap-2 flex-wrap sm:flex-row sm:justify-between sm:items-baseline">
                <div>
                  <h3 className="font-bold text-xl text-[#102949]">{title}</h3>
                  <p className="text-gray-600 font-medium">{organization}</p>
                </div>
                <p className="text-sm text-gray-600">{dates}</p>
              </div>
              {summary && <p className="mt-4 text-gray-600 leading-relaxed">{summary}</p>}
              {skills && (
                <ul className="flex flex-wrap gap-2 mt-4">
                  {skills.map(skill => (
                    <li key={skill} className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700">{skill}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

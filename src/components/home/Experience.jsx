import { motion } from "framer-motion";

const roles = [
  {
    title: "QA & Usability Intern",
    organization: "ODK Media · Irvine, CA",
    dates: "Nov 2026 – Present",
    summary: "Conduct cross-platform QA and usability testing on Roku, Samsung, LG, and VIZIO. Develop automated test scripts to streamline QA workflows.",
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
  },
];

export default function Experience() {
  return (
    <section id="experience-section" className="py-20 bg-white">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <a
          href="/Olivia_Tang_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="float-right mb-3 text-sm underline text-[#102949]"
        >
          View Resume ↗
        </a>

        <motion.h2
          className="font-extrabold text-xl sm:text-2xl tracking-[0.12em] mb-8 text-gray-800"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          EXPERIENCE
        </motion.h2>

        <div className="clear-both grid gap-5">
          {roles.map(({ title, organization, dates, summary }) => (
            <article
              key={organization}
              className="min-w-0 rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm md:last:odd:col-span-2"
            >
              <div className="flex flex-col gap-2 flex-wrap sm:flex-row sm:justify-between sm:items-baseline">
                <div>
                  <h3 className="font-bold text-xl text-[#102949]">
                    {title}
                  </h3>
                  <p className="text-gray-600 font-medium">
                    {organization}
                  </p>
                </div>
                <p className="text-sm text-gray-600">{dates}</p>
              </div>

              {summary && (
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {summary}
                </p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-6 text-gray-700 leading-relaxed">
          <h3 className="font-bold text-[#102949]">Education</h3>
          <p>
            Pasadena City College · Web Design &amp; Development
            certificate in progress
          </p>
        </div>
      </div>
    </section>
  );
}
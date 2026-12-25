import { motion } from "framer-motion";

const roles = [
  {
    title: "QA & Usability Intern",
    organization: "ODK Media · Irvine, CA",
    dates: "Nov 2026 – Present",
    summary: "Conduct cross-platform quality assurance and usability testing. Apply AI-assisted automation to streamline testing workflows, develop structured test cases, validate results through human review, and document findings to support product quality improvements.",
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
        <style>{`@media print {
  body:has(#experience-section) * {visibility:hidden}
  #experience-section, #experience-section * {visibility:visible}
  #experience-section {position:absolute; inset:0; padding:0; background:white}
  body:has(#experience-section) #root > :not(#experience-section) {display:none}
  #experience-section article {break-inside:avoid; padding:10px;box-shadow:none}
  #experience-section h2 {opacity:1!important;transform:none!important}
}`}</style>
        <div className="hidden print:block text-gray-800 mb-5">
          <h1 className="text-2xl font-bold">Olivia Tang · UX/UI Designer</h1>
          <p>Los Angeles, CA · oliviatang.design</p>
          <h2 className="mt-4 font-bold">Selected project · ORBIT</h2>
          <p>Designed and built an interactive satellite tracker in React. Tested zoom and target selection on desktop and mobile.</p>
        </div>
        <button type="button" className="print:hidden float-right mb-3 text-sm underline text-[#102949]" onClick={() => window.print()}>Print / Save résumé</button>
        <motion.h2 className="font-extrabold text-xl sm:text-2xl tracking-[0.12em] mb-8 text-gray-800" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          EXPERIENCE
        </motion.h2>
        <div className="clear-both grid gap-5 print:gap-2">
          {roles.map(({ title, organization, dates, summary }) => (
            <article key={organization} className="min-w-0 rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm md:last:odd:col-span-2">
              <div className="flex flex-col gap-2 flex-wrap sm:flex-row sm:justify-between sm:items-baseline">
                <div>
                  <h3 className="font-bold text-xl text-[#102949]">{title}</h3>
                  <p className="text-gray-600 font-medium">{organization}</p>
                </div>
                <p className="text-sm text-gray-600">{dates}</p>
              </div>
              {summary && <p className="mt-4 text-gray-600 leading-relaxed">{summary}</p>}

            </article>
          ))}
        </div>
        <article className="mt-6 rounded-2xl border border-gray-200 p-5 sm:p-6 text-gray-700 leading-relaxed">
          <h3 className="font-bold text-xl text-[#102949]">AI-Enhanced Product Development</h3>
          <p className="mt-3">I integrate AI-assisted tools into my design, development, and testing workflows to improve efficiency, accelerate iteration, and maintain product quality through human oversight and structured validation.</p>
          <p className="mt-3 text-sm text-gray-600">Claude · Codex · ChatGPT · React · Playwright</p>
        </article>
        <div className="mt-6 text-gray-700 leading-relaxed">
          <h3 className="font-bold text-[#102949]">Education</h3>
          <p>Pasadena City College · Web Design &amp; Development certificate in progress</p>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-24 pb-8 bg-[#102949] overflow-hidden">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <motion.div
          className="max-w-3xl"
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold tracking-[0.18em] uppercase text-blue-200 mb-4">
            UX/UI Designer · Los Angeles
          </p>

          <h1 className="font-extrabold text-[clamp(1.85rem,8vw,3rem)] md:text-6xl tracking-[0.12em] text-white mb-6">
            OLIVIA TANG
          </h1>

          <p className="text-xl md:text-2xl text-blue-50 mb-3 leading-relaxed">
            Care is noticing what matters, then designing around it.
          </p>

          <p className="text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed mb-8">
            My work as a behavior technician taught me to notice where people pause or need a cue. I bring that eye for detail to the interfaces I build in React and test across devices.
          </p>

          <motion.button
            type="button"
            onClick={scrollToProjects}
            className="inline-flex items-center px-6 py-3 font-semibold text-[#102949] rounded-md bg-white hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors duration-300 cursor-pointer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects
          </motion.button>
          <a href="#experience-section" className="inline-block px-5 py-3 text-white underline underline-offset-4">View résumé</a>
        </motion.div>
      </div>
    </section>
  );
}

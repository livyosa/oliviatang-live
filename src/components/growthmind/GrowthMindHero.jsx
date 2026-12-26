import phones from "../../assets/images/growthmind-phones.png";

import { motion } from "framer-motion";

export default function Hero({ openDemo }) {
  return (
<section className="relative overflow-hidden bg-gradient-to-b from-[#151619] to-[#243326] text-white flex items-start justify-center pt-28 pb-16">
      
      {/* Floating background */}
      <motion.div
        className="absolute top-20 left-16 w-28 h-28 bg-emerald-700/10 rounded-full blur-2xl"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-32 right-20 w-36 h-36 bg-green-700/10 rounded-full blur-2xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

{/* Hero content wrapper */}
<div className="relative z-10 flex flex-col items-center text-center px-6">

  {/* Hero text */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="max-w-xl"
  >
    <p className="text-xs font-semibold tracking-widest text-[#b6c9a7]">UX RESEARCH · PRODUCT DESIGN</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold mb-4">
      GrowthMind
    </h1>
<p className="text-neutral-200 text-lg">
      Building habits through clarity, structure, and calm.
    </p>
  </motion.div>

  {/* Hero image */}
  <button type="button" onClick={() => openDemo(2)} className="group mt-5 rounded-xl" aria-label="Try GrowthMind demo">
    <span className="inline-block rounded-full px-6 py-3 bg-[#37572c] text-white font-semibold group-hover:bg-[#233d1a]">Try the demo →</span>
  <span className="relative block mt-8 pb-5">
  <motion.img
    src={phones}
    alt="GrowthMind app screens"
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4, duration: 0.8 }}
    className="w-full max-w-4xl mx-auto"
  />
    <span aria-hidden="true" className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/95 px-4 py-2 text-sm font-semibold text-white shadow-lg ring-1 ring-white/40">
              <span className="[@media(pointer:fine)]:hidden">Tap to explore</span>
              <span className="hidden [@media(pointer:fine)]:inline">Click to explore</span>
            </span>
  </span>
  </button>

</div>


    </section>
  );
}

import phones from "../../assets/images/growthmind-phones.png";

export default function Hero({ openDemo }) {
  return (
    <section className="bg-gradient-to-b from-[#17171b] to-[#243326] pt-28 pb-12 text-center text-slate-100">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <p className="text-xs font-semibold tracking-widest text-[#b6c9a7]">UX RESEARCH · PRODUCT DESIGN</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold">GrowthMind</h1>
        <p className="mt-4 text-lg">Building habits through clarity, structure, and calm.</p>
        <p className="mt-3 text-sm text-slate-300">Team project · 2025</p>
        <button type="button" onClick={() => openDemo(2)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#b6c9a7] px-5 py-2 text-sm font-semibold hover:bg-[#37572c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Try the demo ↓</button>
        <button type="button" onClick={() => openDemo(2)} aria-label="Try GrowthMind demo from the app screens" className="relative mx-auto mt-8 block w-full max-w-2xl rounded-2xl">
          <img src={phones} alt="GrowthMind app screens" className="block w-full h-auto"/>
          <span className="mt-3 inline-block text-sm font-semibold text-[#b6c9a7]">
            <span className="[@media(pointer:fine)]:hidden">Tap to explore</span>
            <span className="hidden [@media(pointer:fine)]:inline">Click to explore</span>
          </span>
        </button>
      </div>
    </section>
  );
}
